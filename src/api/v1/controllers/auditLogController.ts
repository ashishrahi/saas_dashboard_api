import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AuditService } from "../services/index";
import { ApiResponse } from "../../../utilis/ApiResponse";

//   Get All Audit Logs

export const getAuditLogsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message, data } = await AuditService.getAuditLogsService(
      req.query,
    );

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};

//  Get Audit Logs By Entity Name

export const getAuditLogsByEntityController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { entityName } = req.params;

    const { message, data } =
      await AuditService.getAuditLogsByEntityService(entityName);

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};

//  Get Single Audit Log Detail
export const getAuditLogDetailController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { message, data } =
      await AuditService.getAuditLogDetailService(id);

    return res.status(StatusCodes.OK).json(new ApiResponse(message, data));
  } catch (error) {
    next(error);
  }
};