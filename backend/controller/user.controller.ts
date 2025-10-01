import { NextRequest } from "next/server";
import { UserService } from "../services/user.service";
import { ApiResponse } from "../types/apiResponse";
import registerSchema from "@/schema/registerSchema";
import { User } from "@prisma/client";

export class UserController {
  constructor(private userService: UserService) {}

  async register(request: NextRequest): Promise<ApiResponse<User | unknown>> {
    try {
      const body = await request.json();
      const validatedData = registerSchema.parse(body);

      return await this.userService.createUser(validatedData);
    } catch (error) {
      // if (error instanceof ZodError) {
      //   const validationErrors = error.errors.map((err) => ({
      //     field: err.path.join("."),
      //     message: err.message,
      //   }));

      //   return {
      //     status: "validation_error",
      //     message: "Validation failed",
      //     data: validationErrors,
      //   };
      // }
      console.error("Unhandled controller error:", error);

      return {
        status: "error",
        message: "An unexpected error occurred",
        data: null,
      };
    }
  }
}
