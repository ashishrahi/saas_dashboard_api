import { Document } from "mongoose";

// Backend interface
export interface IPlan {
  name: string;
  price?: number;
  period?: string;
  description?: string;
  isActive: boolean;
  features: string[]; 
  popular: boolean;
}

// Mongoose Document interface
export interface IPlanDocument extends IPlan, Document {}