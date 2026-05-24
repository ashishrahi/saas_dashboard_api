import Permission from "../../../models/permissionModel";

export const permissionRepository = {
  create: async (payload: any) => {
    return await Permission.create(payload);
  },

  findAll: async (tenantId: string) => {
    return await Permission.find({ tenantId });
  },

  findById: async (id: string, tenantId: string) => {
    return await Permission.findOne({ _id: id, tenantId });
  },

  delete: async (id: string, tenantId: string) => {
    return await Permission.findOneAndDelete({ _id: id, tenantId });
  },
};