import { UserService } from "../services/user.service";
import { UserController } from "./user.controller";

export const userController = new UserController(new UserService());