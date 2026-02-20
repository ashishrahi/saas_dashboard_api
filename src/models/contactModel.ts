import mongoose, { Schema, Document } from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;

  isActive: boolean;
  isRead: boolean;
  deletedAt?: Date;
}

const contactSchema = new Schema<IContact>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    subject: {
      type: String,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    isRead: {
      type: Boolean,
      default: false, 
    },

    isActive: {
      type: Boolean,
      default: true, 
    },

    deletedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IContact>("Contact", contactSchema);