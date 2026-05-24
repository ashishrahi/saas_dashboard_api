import { ApiError } from "../../../utilis/AppError";
import { roleRepository } from "../repository/roleRepository";

export const roleService = {
  createRole: async (payload: any, tenantId: string) => {
    if (!payload.name) {
      throw new ApiError("Role name is required", 400);
    }

    return await roleRepository.createRole({
      ...payload,
      tenantId,
    });
  },

  getRoles: async (tenantId: string) => {
    return await roleRepository.findRoles(tenantId);
  },

  updateRole: async (id: string, tenantId: string, payload: any) => {
    const role = await roleRepository.updateRole(id, tenantId, payload);

    if (!role) throw new ApiError("Role not found", 404);

    return role;
  },

  deleteRole: async (id: string, tenantId: string) => {
    const role = await roleRepository.deleteRole(id, tenantId);

    if (!role) throw new ApiError("Role not found", 404);

    return role;
  },
};