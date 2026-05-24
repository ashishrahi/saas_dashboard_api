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

// -------------------- REGISTER --------------------
export const registerService = async (
  payload: Partial<IUser> & {
    email: string;
    password: string;
    role: string;
    name: string;
  }
): Promise<AuthResponse> => {
  const { name, email, password } = payload;

  if (!name || !email || !password) {
    throw new ApiError("Name, email and password are required", 400);
  }

  // STEP 1: CREATE TENANT
  const tenant = await Tenant.create({
    name: name + " Org",
    email,
  });

  // STEP 2: CREATE AUTH
  const tenantObjectId = tenant._id as mongoose.Types.ObjectId;
  const authPayload: IAuthInput = {
    tenantId: tenantObjectId,
    email,
    password,
    role: "admin",
  };

  const auth: IAuthDocument = await authRepository.createAuth(authPayload);

  // 🔥 STEP 3: CREATE USER
  const userPayload: IUser = {
    tenantId: tenant._id as mongoose.Types.ObjectId,
    authId: auth._id as mongoose.Types.ObjectId,
    name,
    email,
    isActive: true,
  };

  const user = await userRepository.createUser(userPayload);

  return {
  success: true,
  message: "Tenant + Admin created successfully",
  data: {
    tenant,
    auth: auth.toObject(),   // ✅ FIX
    user: user.toObject(),   // ✅ FIX
  },
};
};

// -------------------- LOGIN --------------------
export const loginService = async (payload: {
  email: string;
  password: string;
  tenantId: string;
}): Promise<AuthResponse> => {
  const { email, password, tenantId } = payload;

  if (!email || !password || !tenantId) {
    throw new ApiError("Email and password are required", 400);
  }

  //  Find user WITHOUT tenant first (simple version)
   const auth = await authRepository.findOneAuth(email, tenantId);

  if (!auth) {
    throw new ApiError("Invalid credentials", 401);
  }

  const isMatch = await auth.comparePassword(password);
  if (!isMatch) {
    throw new ApiError("Invalid credentials", 401);
  }

  const user = await userRepository.findOneUser({
    authId: auth._id ,
    tenantId: auth.tenantId,
  });

  //TOKEN WITH TENANT
  const token = generateToken({
   userId: auth._id.toString(),
  tenantId: auth.tenantId.toString(),
    role: auth.role,
  });

  const refreshToken = generateRefreshToken(
    (auth._id as mongoose.Types.ObjectId).toString()
  );

  return {
    success: true,
    message: MESSAGES.AUTH.LOGIN_SUCCESS,
    data: { auth, user, token, refreshToken },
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

  // NEW TOKEN WITH TENANT
 const newToken = generateToken({
  userId: (auth._id as any).toString(),
  tenantId: (auth.tenantId as any).toString(),
  role: auth.role || "user",
});

  return {
    success: true,
    message: "Token refreshed",
    data: { token: newToken },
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
    throw new ApiError("Invalid refresh token", 400);
  }

  userFound.refreshTokens.splice(tokenIndex, 1);
  await userFound.save();

  return {
    success: true,
    message: MESSAGES.AUTH.LOGOUT_SUCCESS,
  };
};