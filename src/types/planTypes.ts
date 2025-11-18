import { Types } from "mongoose";

export interface IPlan {
  name: string;
  price: number;
  period?: string;
  description: string;
  isActive: boolean;
  features: string;
  popular: boolean;
}
