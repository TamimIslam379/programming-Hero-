import { Response, Request } from "express";
import http from "http-status-codes";
import { userService } from "./user.service";

const userCreate = async (req: Request, res: Response) => {
  try {
    const user = await userService.userCreateFun(req.body);
    if ([req.body.name, req.body.email].some((element) => !element)) {
      return res.status(http.BAD_REQUEST).json({
        message: "Cradentials are required fields",
      });
    }

    return res
      .status(http.CREATED)
      .json({ message: "User create Successfully", data: user });
  } catch (err: any) {
    if (err.code === 11000)
      return res.status(http.CONFLICT).json({
        message: "User already exists with this email",
      });
    res.status(http.BAD_GATEWAY).json({
      message: `something went wrong ${err.message}`,
    });
  }
};
 
export const UserController = { userCreate };
