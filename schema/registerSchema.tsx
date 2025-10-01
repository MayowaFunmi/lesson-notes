import * as z from 'zod';

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters long'),
  email: z.email('Invalid email address'),
  firstName: z.string().min(3, 'First name is required and should be at least 3 characters long'),
  lastName: z.string().min(3, 'Last name is required and should be at least 3 characters long'),
  gender: z.string().min(3, 'Gender is required and should be at least 3 characters long'),
  middleName: z.string().optional(),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits long'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  confirmPassword: z.string(),
  role: z.string().min(1, 'Role is required'),
}).refine((data) => data.password === data.confirmPassword, {
  path: ['confirmPassword'],
  message: 'Passwords do not match',
})

export default registerSchema;
// username email firstName lastName middleName phoneNumber password roleId