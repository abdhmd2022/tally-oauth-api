import { z } from 'zod';

export const SuccessResponseSchema = <T extends z.ZodTypeAny>(schema: T) =>
  z.object({
    success: z.boolean(),

    message: z.string().optional(),

    data: schema,
  });
