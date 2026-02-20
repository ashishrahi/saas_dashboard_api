import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ContactService } from "../services/index";
import { ApiResponse } from "../../../types/ApiResponseTypes";

export const createContactController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message, data } = await ContactService.createContactService(
      req.body,
    );

    return res.status(StatusCodes.CREATED).json({
      success: true,
      message,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getContactsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message, data } = await ContactService.getContactsService();

    return res.status(StatusCodes.OK).json({
      success: true,
      message,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const detailsContactController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { message, data } = await ContactService.detailContactService(id);

    return res.status(StatusCodes.OK).json({
      success: true,
      message,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateContactController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { message, data } = await ContactService.updateContactService(
      id,
      req.body,
    );

    return res.status(StatusCodes.OK).json({
      success: true,
      message,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteContactController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { message, data } = await ContactService.deleteContactService(id);

    return res.status(StatusCodes.OK).json({
      success: true,
      message,
      data,
    });
  } catch (error) {
    next(error);
  }
};