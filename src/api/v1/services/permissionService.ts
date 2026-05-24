import { ApiError } from "../../../utilis/AppError";
import { permissionRepository } from "../repository/permissionRepository";

export const permissionService = {
  createPermission: async (payload: any, tenantId: string) => {
    if (!payload.name || !payload.module) {
      throw new ApiError("Name and module required", 400);
    }

    return await permissionRepository.create({
      ...payload,
      tenantId, 
    });
  },

  getPermissions: async (tenantId: string) => {
    return await permissionRepository.findAll(tenantId);
  },

  deletePermission: async (id: string, tenantId: string) => {
    const perm = await permissionRepository.delete(id, tenantId);

    if (!perm) throw new ApiError("Permission not found", 404);

    return perm;
  },
};