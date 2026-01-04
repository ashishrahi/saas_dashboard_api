import { Types } from "mongoose";

export interface IUser {
  authId: Types.ObjectId; 
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
  genderId?: Types.ObjectId; 
  createdAt?: Date;
  updatedAt?: Date;
  
}
