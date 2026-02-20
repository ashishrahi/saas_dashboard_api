
export interface IContact {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;

  isActive: boolean;       
  isRead?: boolean;         
  deletedAt?: Date;

  createdAt?: Date;
  updatedAt?: Date;
}