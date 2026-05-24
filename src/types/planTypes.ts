import { Document, Schema } from "mongoose";


export interface IPlan {
  name: string;
  price?: number;
  period?: string;
  description?: string;

  features: string[];

  isActive: boolean;
  isDeleted: boolean;
  popular: boolean;

  buttonText: string;
  isCustom: boolean;

  createdBy?: Schema.Types.ObjectId;
  updatedBy?: Schema.Types.ObjectId;
  deletedBy?: Schema.Types.ObjectId;

  deletedAt?: Date;

}

// Mongoose Document interface
export interface IPlanDocument extends IPlan, Document {}