import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISubCategory extends Document {
  name: string;
  description?: string;
  categoryId: Types.ObjectId;
  isActive: boolean;
  deletedAt?: Date;
}

const subCategorySchema = new Schema<ISubCategory>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISubCategory>("SubCategory", subCategorySchema);

