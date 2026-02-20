import mongoose, { Schema, Document, Types } from "mongoose";

export interface ICategory extends Document {
  name: string;
  description?: string;
  moduleId?: Types.ObjectId;
  isActive: boolean;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { 
      type: String, 
      required: true },
    description: { 
      type: String 
    },

    moduleId: {
      type: Schema.Types.ObjectId,
      ref: "Module",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICategory>("Category", categorySchema);
