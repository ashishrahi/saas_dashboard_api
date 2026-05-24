import { Request, Response, NextFunction } from "express";
import { permissionService } from "../services/permissionService";
import { ApiError } from "../../../utilis/AppError";

// CREATE PERMISSION
export const createPermission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.tenant) {
      throw new ApiError("Tenant not found", 400);
    }

    const tenantId: string = req.tenant;

    const perm = await permissionService.createPermission(
      req.body,
      tenantId
    );

    res.json({
      success: true,
      data: perm,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL PERMISSIONS
export const getPermissions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.tenant) {
      throw new ApiError("Tenant not found", 400);
    }

    const tenantId: string = req.tenant;

    const perms = await permissionService.getPermissions(tenantId);

    res.json({
      success: true,
      data: perms,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE PERMISSION
export const deletePermission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.tenant) {
      throw new ApiError("Tenant not found", 400);
    }

    const tenantId: string = req.tenant;

    const perm = await permissionService.deletePermission(
      req.params.id,
      tenantId
    );

    res.json({
      success: true,
      data: perm,
    });
  } catch (error) {
    next(error);
  }
};