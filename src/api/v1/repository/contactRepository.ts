import Contact from "../../../models/contactModel";
import { IContact } from "../../../types/IContact";
import { Document } from "mongoose";

export interface IContactDocument extends IContact, Document {}

export const ContactRepository = {
  createContact: async (payload: IContact): Promise<IContactDocument> => {
    const newContact = new Contact(payload);
    return await newContact.save();
  },

  findContacts: async (
    query: Partial<IContact> = {}
  ): Promise<IContactDocument[]> => {
    return await Contact.find({ ...query, isActive: true });
  },

  findContactById: async (
    id: string
  ): Promise<IContactDocument | null> => {
    return await Contact.findOne({ _id: id, isActive: true });
  },

  updateContact: async (
    id: string,
    payload: Partial<IContact>
  ): Promise<IContactDocument | null> => {
    return await Contact.findByIdAndUpdate(id, payload, { new: true });
  },

  deleteContact: async (
    id: string
  ): Promise<IContactDocument | null> => {
    // Soft delete
    return await Contact.findByIdAndUpdate(
      id,
      { isActive: false, deletedAt: new Date() },
      { new: true }
    );
  },
};