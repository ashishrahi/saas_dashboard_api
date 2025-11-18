import { Types } from "mongoose";

export interface IFeature {
  name: string;
  description?: string;
  moduleId?: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}
