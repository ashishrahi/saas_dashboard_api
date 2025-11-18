import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import {userService} from "../services/index";
import { ApiResponse } from "../../../types/ApiResponseTypes";



// getUserController
export const getUserController = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const { success, message, data } = await userService.getUserService(payload) as ApiResponse
    res.status(StatusCodes.CREATED )
       .json({ success, message, data });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR)
       .json({ message: "Error creating user", error });
  }
};

// updateUserController
export const updateUserController = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const {id} = req.params
    const { success, message, data } = await userService.updateUserService(id,payload) as ApiResponse
    res.status(StatusCodes.OK )
       .json({ success, message, data });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR)
       .json({ message: "Error signing in", error });
  }
};



// deleteUserController
export const deleteUserController = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const { success, message, data } = await userService.deleteUserService(id) as ApiResponse
    res.status(StatusCodes.OK)
       .json({ success, message, data });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR)
       .json({ message: "Error signing in", error });
  }
};
