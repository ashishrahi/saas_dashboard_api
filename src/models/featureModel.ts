import mongoose, { Schema, Document, Types } from "mongoose";

export interface IFeature extends Document {
  name: string;
  title: string;
  description: string;
  categoryId?: Types.ObjectId;
  isActive: boolean;
}

const featureSchema = new Schema<IFeature>(
  {
    title: { type: String, required: true },
    description: { type: String },

    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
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

export default mongoose.model<IFeature>("Feature", featureSchema);
