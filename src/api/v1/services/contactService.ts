import { IContact } from "../../../types/IContact";
import { ContactRepository } from "../repository/index";
import { MESSAGES } from "../../../messages/messages";
import { ApiError } from "../../../utilis/AppError";

export const createContactService = async (payload: IContact) => {
  const created = await ContactRepository.createContact(payload);

  return {
    message: MESSAGES.CONTACT.CREATE_SUCCESS,
    data: created,
  };
};

export const getContactsService = async (query: Partial<IContact> = {}) => {
  const contacts = await ContactRepository.findContacts(query);

  return {
    message: MESSAGES.CONTACT.FETCH_SUCCESS,
    data: contacts,
  };
};

export const detailContactService = async (id: string) => {
  const contact = await ContactRepository.findContactById(id);

  if (!contact) {
    throw new ApiError("Failed to fetch contact", 400);
  }

  return {
    message: MESSAGES.CONTACT.FETCH_SUCCESS,
    data: contact,
  };
};

export const updateContactService = async (
  id: string,
  payload: Partial<IContact>,
) => {
  const updated = await ContactRepository.updateContact(id, payload);

  if (!updated) {
    throw new ApiError("Failed to update contact", 400);
  }

  return {
    message: MESSAGES.CONTACT.UPDATE_SUCCESS,
    data: updated,
  };
};

export const deleteContactService = async (id: string) => {
  const deleted = await ContactRepository.deleteContact(id);

  if (!deleted) {
    throw new ApiError("Failed to delete contact", 400);
  }

  return {
    message: MESSAGES.CONTACT.DELETE_SUCCESS,
    data: deleted,
  };
};