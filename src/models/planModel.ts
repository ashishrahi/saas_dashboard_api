import mongoose, { Schema, Document } from "mongoose";

export interface IPlan extends Document {
  name: string;
  price?: number; // Enterprise custom ho sakta hai
  period?: string; // per month / per year
  description?: string;
  features: string[]; // 🔥 array hona chahiye
  isActive: boolean;
  popular: boolean;
  buttonText: string; // Get Started / Start Free Trial / Contact Sales
  isCustom: boolean; // Enterprise custom pricing
}

const planSchema = new Schema<IPlan>(
  {
    name: { type: String, required: true },

    price: { type: Number }, // optional (Enterprise ke liye)

    period: { type: String }, // "per month"

    description: { type: String },

    features: [
      {
        type: String,
        required: true,
      },
    ],

    isActive: { type: Boolean, default: true },

    popular: { type: Boolean, default: false },

    buttonText: { type: String, default: "Get Started" },

    isCustom: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IPlan>("Plan", planSchema);