import { string } from "zod";

export interface RegisterData {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phoneNumber: string;
  password: string;
  roleId: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phoneNumber: string;
  roleId: string;
  createdAt: string;
}

export interface ApiResponse<T = null> {
    status: 'success' | 'error';
    message: string;
    data: T | null;
}
