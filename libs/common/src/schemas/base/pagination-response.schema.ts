import { z } from 'zod';

export const PaginationResponseSchema = <T extends z.ZodTypeAny>(schema: T) =>
  z.object({
    success: z.boolean(),

    message: z.string().optional(),

    meta: z.object({
      limit: z.number(),
      totalItems: z.number(),
      firstPage: z.number().default(1),
      previousPage: z.number(),
      currentPage: z.number(),
      nextPage: z.number(),
      lastPage: z.number(),
    }),

    data: z.array(schema),
  });
