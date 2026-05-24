import mongoose, { Schema, Document } from "mongoose";

export interface IPlan extends Document {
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

const planSchema = new Schema<IPlan>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    price: {
      type: Number,
      min: 0,
    },

    period: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
    },

    features: {
      type: [String],
      default: [],
      validate: {
        validator: function (v: string[]) {
          return Array.isArray(v);
        },
        message: "Features must be an array",
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    popular: {
      type: Boolean,
      default: false,
    },

    buttonText: {
      type: String,
      default: "Get Started",
    },

    isCustom: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    deletedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexing for performance
// planSchema.index({ name: 1 });
// planSchema.index({ isActive: 1 });
// planSchema.index({ isDeleted: 1 });

export default mongoose.model<IPlan>("Plan", planSchema);