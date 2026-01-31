import express from "express";
import cors from "cors";
import { UserController } from "./modules/user/user.controller";
import { router } from "./routes/index.routes";
import { globalErrHandler } from "./middlewares/globalErrorHanlder.middleware";

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", router);

// For Error Hanlder
app.use(globalErrHandler);

export default app;
