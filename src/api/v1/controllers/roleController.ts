import { Request, Response, NextFunction } from "express";
import { roleService } from "../services/roleService";

export const createRole = async (req: any, res: Response, next: NextFunction) => {
  try {
    const role = await roleService.createRole(req.body, req.tenantId);

    res.json({ success: true, data: role });
  } catch (error) {
    next(error);
  }
};

export const getRoles = async (req: any, res: Response, next: NextFunction) => {
  try {
    const roles = await roleService.getRoles(req.tenantId);

    res.json({ success: true, data: roles });
  } catch (error) {
    next(error);
  }
};

export const updateRole = async (req: any, res: Response, next: NextFunction) => {
  try {
    const role = await roleService.updateRole(
      req.params.id,
      req.tenantId,
      req.body
    );

    res.json({ success: true, data: role });
  } catch (error) {
    next(error);
  }
};

export const deleteRole = async (req: any, res: Response, next: NextFunction) => {
  try {
    const role = await roleService.deleteRole(
      req.params.id,
      req.tenantId
    );

    res.json({ success: true, data: role });
  } catch (error) {
    next(error);
  }
};