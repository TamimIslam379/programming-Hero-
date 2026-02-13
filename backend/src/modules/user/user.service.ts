import { IAuthProvider, IUser } from "./user.interface";
import { User } from "./user.model";

const userCreateFun = async (payload: Partial<IUser>) => {
  const { email, ...rest } = payload;
  const isUserExist = await User.findOne({ email });

  if (isUserExist) {
    throw new Error("User Already Exist."); //? AppError
  }

  const authProvider: IAuthProvider = {
    provider: "credential",
    providerId: email as string,
  };

  const user = await User.create({
    email,
    auths : [authProvider],
    ...rest
  });
  return user;
};

export const userService = {
  userCreateFun,
};
