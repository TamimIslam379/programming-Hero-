import { Types } from "mongoose";

export interface IAuthProvider {
  provider: "google" | "credential";
  providerId: string;
}

export enum ActiveStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  BLOCKED = "BLOCKED",
}

export enum ROLE {
  SUPERADMIN = "SUPERADMIN",
  ADMIN = "ADMIN",
  USER = "USER",
  GUIDE = "GUIDE",
}

export interface IUser {
  name: string;
  email: string;
  password?: string;
  avatar?: string;
  phone?: string;
  picture?: string;
  address?: string;
  isDeleted?: boolean;
  isVerified?: boolean;

  auths: IAuthProvider[];
  isActive?: ActiveStatus;
  role?: ROLE;
  booking?: Types.ObjectId[];
  guides?: Types.ObjectId[];
}
