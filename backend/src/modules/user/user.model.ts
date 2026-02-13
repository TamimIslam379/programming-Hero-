import { ActiveStatus, IAuthProvider, IUser, ROLE } from "./user.interface";
import { model, Schema } from "mongoose";

const authProviderSchema = new Schema<IAuthProvider>(
  {
    provider: { type: String, require: true },
    providerId: { type: String, require: true },
  },
  { _id: false },
);

const userSchema = new Schema<IUser>(
  {
    name: { type: String, trim: true, required: true },
    email: { type: String, trim: true, required: true, unique: true },
    password: { type: String, trim: true },
    role: { type: String, enum: Object.values(ROLE), default: ROLE.USER },
    isDeleted: { type: Boolean, default: false },
    isActive: { type: String, enum: Object.values(ActiveStatus) },
    isVerified: { type: Boolean, default: false },
    phone: { type: String },
    picture: { type: String },
    address: { type: String },

    auths: [authProviderSchema],
  },
  { versionKey: false },
);

export const User = model<IUser>("User", userSchema);
