import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPlan extends Document {
  name: string;
  price: number;
  period?: string;
  description: string;
  isActive: boolean;
  features: string;
  popular:boolean;
}

const planSchema = new Schema<IPlan>(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    period: { type: String, required: true},
    description: { type: String },
    features: {type: String},
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IPlan>("Plan", planSchema);
