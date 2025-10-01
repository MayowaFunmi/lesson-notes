import prisma from "@/lib/prisma";
import { UserRegisterDto } from "../dto.user.dto";
import { ApiResponse } from "../types/apiResponse";
import { hashPassowrd } from "../providers/passwords";

export class UserService {
  constructor() {}
  async createUser(data: UserRegisterDto): Promise<ApiResponse> {
    try {
      const {
        username,
        firstName,
        lastName,
        middleName,
        email,
        gender,
        phoneNumber,
        password,
        role,
      } = data;

      const userExists = await prisma.user.findFirst({
        where: {
          OR: [{ username }, { email }, { phoneNumber }],
        },
      });

      if (userExists) {
        return {
          status: "conflict",
          message: "User with username, email or phone number already exists",
          data: null,
        };
      }

      const existingRole = await prisma.role.findUnique({
        where: { name: role },
      });

      if (!existingRole) {
        return {
          status: "notFound",
          message: `Role '${role}' does not exist`,
          data: null,
        };
      }

      const hashedPassword = await hashPassowrd(password);
      if (!hashedPassword) {
        return {
          status: "error",
          message: "Failed to hash password",
          data: null,
        };
      }

      const user = await prisma.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            username,
            firstName,
            lastName,
            middleName,
            email,
            gender,
            phoneNumber,
            password: hashedPassword,
          },
        });

        await tx.userRole.create({
          data: {
            userId: newUser.id,
            roleId: existingRole.id,
          },
        });
        return newUser;
      });

      return {
        status: "success",
        message: "User created successfully",
        data: {
          ...user,
          password: undefined,
          roles: [role],
        },
      };
    } catch (error) {
      console.error("Error creating user:", error);

      return {
        status: "error",
        message: "An unexpected error occurred",
        data: null,
      };
    }
  }
}
