import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import Tenant from "../../../models/tenantModel";
import { authRepository } from "../repository/authRepository";
import { userRepository } from "../repository/userRepository";

import {
  generateToken,
  generateRefreshToken,
} from "../../../utilis/generateToken";

import { MESSAGES } from "../../../messages/messages";
import { IAuthDocument, IAuthInput } from "../../../types/authTypes";
import { IUser } from "../../../types/userTypes";
import { ApiError } from "../../../utilis/AppError";

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: any;
}

interface LogoutPayload {
  refreshToken: string;
}

const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const toSafeAuth = (auth: IAuthDocument) => {
  const obj = auth.toObject();
  delete obj.password;
  delete obj.refreshTokens;
  return obj;
};

const persistRefreshToken = async (
  auth: IAuthDocument,
  refreshToken: string
) => {
  const tokenHash = await bcrypt.hash(refreshToken, 10);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
  auth.refreshTokens.push({ tokenHash, expiresAt });
  await auth.save();
};

const issueAuthTokens = async (auth: IAuthDocument) => {
  const authId = (auth._id as mongoose.Types.ObjectId).toString();
  const tenantId = auth.tenantId.toString();

  const token = generateToken({
    userId: authId,
    tenantId,
    role: auth.role,
  });

  const refreshToken = generateRefreshToken(authId);
  await persistRefreshToken(auth, refreshToken);

  return { token, refreshToken, tenantId };
};

// -------------------- REGISTER --------------------
export const registerService = async (
  payload: Partial<IUser> & {
    email: string;
    password: string;
    name: string;
  }
): Promise<AuthResponse> => {
  const { name, email, password } = payload;

  if (!name || !email || !password) {
    throw new ApiError("Name, email and password are required", 400);
  }

  const existingTenant = await Tenant.findOne({ email });
  if (existingTenant) {
    throw new ApiError("An account with this email already exists", 409);
  }

  const existingAuth = await authRepository.findAuthByEmail(email);
  if (existingAuth) {
    throw new ApiError("An account with this email already exists", 409);
  }

  const tenant = await Tenant.create({
    name: name + " Org",
    email,
  });

  const tenantObjectId = tenant._id as mongoose.Types.ObjectId;
  const authPayload: IAuthInput = {
    tenantId: tenantObjectId,
    email,
    password,
    role: "admin",
  };

  const auth: IAuthDocument = await authRepository.createAuth(authPayload);

  const userPayload: IUser = {
    tenantId: tenant._id as mongoose.Types.ObjectId,
    authId: auth._id as mongoose.Types.ObjectId,
    name,
    email,
    isActive: true,
  };

  const user = await userRepository.createUser(userPayload);
  const { token, refreshToken, tenantId } = await issueAuthTokens(auth);

  return {
    success: true,
    message: "Account created successfully",
    data: {
      tenantId,
      tenant: tenant.toObject(),
      auth: toSafeAuth(auth),
      user: user.toObject(),
      token,
      refreshToken,
    },
  };
};

// -------------------- LOGIN --------------------
export const loginService = async (payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> => {
  const email = payload.email?.trim() ?? "";
  const password = payload.password ?? "";

  if (!email || !password) {
    const missing: string[] = [];
    if (!email) missing.push("email");
    if (!password) missing.push("password");
    throw new ApiError(
      `Login requires ${missing.join(" and ")} in the JSON body. tenantId is not required — it is resolved from your account after sign-in.`,
      400
    );
  }

  const emailCount = await authRepository.countByEmail(email);
  if (emailCount > 1) {
    throw new ApiError(
      "Multiple accounts found for this email. Contact support.",
      409
    );
  }

  const auth = await authRepository.findAuthByEmail(email);

  if (!auth) {
    throw new ApiError("Invalid credentials", 401);
  }

  const isMatch = await auth.comparePassword(password);
  if (!isMatch) {
    throw new ApiError("Invalid credentials", 401);
  }

  const user = await userRepository.findOneUser({
    authId: auth._id,
    tenantId: auth.tenantId,
  });

  const { token, refreshToken, tenantId } = await issueAuthTokens(auth);

  return {
    success: true,
    message: MESSAGES.AUTH.LOGIN_SUCCESS,
    data: {
      tenantId,
      auth: toSafeAuth(auth),
      user: user?.toObject() ?? null,
      token,
      refreshToken,
    },
  };
};

// -------------------- REFRESH --------------------
export const refreshService = async (
  body: { refreshToken?: string } | string
): Promise<AuthResponse> => {
  const refreshToken =
    typeof body === "string" ? body : body?.refreshToken;

  if (!refreshToken) {
    throw new ApiError("Refresh token missing", 400);
  }

  const refreshSecret = process.env.JWT_REFRESH_SECRET;
  if (!refreshSecret) {
    throw new ApiError("JWT refresh secret not configured", 500);
  }

  const decoded = jwt.verify(refreshToken, refreshSecret) as {
    userId: string;
  };

  const auth = await authRepository.findAuthById(decoded.userId);
  if (!auth) {
    throw new ApiError("User not found", 404);
  }

  const newToken = generateToken({
    userId: (auth._id as mongoose.Types.ObjectId).toString(),
    tenantId: auth.tenantId.toString(),
    role: auth.role || "user",
  });

  return {
    success: true,
    message: "Token refreshed",
    data: { token: newToken, tenantId: auth.tenantId.toString() },
  };
};

// -------------------- LOGOUT --------------------
export const logoutService = async (
  payload: LogoutPayload
): Promise<AuthResponse> => {
  const { refreshToken } = payload;

  if (!refreshToken) {
    throw new ApiError("Refresh token missing", 400);
  }

  const users = await authRepository.findUsersWithValidRefreshTokens();

  let userFound: IAuthDocument | null = null;
  let tokenIndex = -1;

  for (const user of users) {
    for (let i = 0; i < user.refreshTokens.length; i++) {
      const token = user.refreshTokens[i];
      const match = await bcrypt.compare(refreshToken, token.tokenHash);
      if (match) {
        userFound = user;
        tokenIndex = i;
        break;
      }
    }
    if (userFound) break;
  }

  if (!userFound) {
    return {
      success: true,
      message: MESSAGES.AUTH.LOGOUT_SUCCESS,
    };
  }

  userFound.refreshTokens.splice(tokenIndex, 1);
  await userFound.save();

  return {
    success: true,
    message: MESSAGES.AUTH.LOGOUT_SUCCESS,
  };
};
