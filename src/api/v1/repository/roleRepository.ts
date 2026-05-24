import Role, { IRole } from "../../../models/roleModel";

export const roleRepository = {
  createRole: async (payload: Partial<IRole>) => {
    return await Role.create(payload);
  },

  findRoles: async (tenantId: string) => {
    return await Role.find({ tenantId, isActive: true });
  },

  findRoleById: async (id: string, tenantId: string) => {
    return await Role.findOne({ _id: id, tenantId });
  },

  updateRole: async (id: string, tenantId: string, payload: Partial<IRole>) => {
    return await Role.findOneAndUpdate(
      { _id: id, tenantId },
      payload,
      { new: true }
    );
  },

  deleteRole: async (id: string, tenantId: string) => {
    return await Role.findOneAndUpdate(
      { _id: id, tenantId },
      { isActive: false },
      { new: true }
    );
  },
};