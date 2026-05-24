import mongoose, { Schema, Document } from "mongoose";

export interface IPermission extends Document {
  name: string;
  module: string;
  description?: string;
}

const permissionSchema = new Schema<IPermission>(
  {
    name: { type: String, required: true, unique: true }, 
    module: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IPermission>("Permission", permissionSchema);