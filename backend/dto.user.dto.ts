import registerSchema from '@/schema/registerSchema';
import { z } from 'zod';

export type UserRegisterDto = z.infer<typeof registerSchema>;