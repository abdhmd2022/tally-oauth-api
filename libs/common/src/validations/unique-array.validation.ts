import { z } from 'zod';

type UniqueOptions<T> = {
  label?: string;
  selector?: (item: T) => unknown;
  message?: string;
};

export const uniqueRefine =
  <T>(options?: UniqueOptions<T>) =>
  (items: T[], ctx: z.core.$RefinementCtx) => {
    const seen = new Map<unknown, number>();

    items.forEach((item, index) => {
      const value = options?.selector ? options.selector(item) : item;

      if (seen.has(value)) {
        ctx.addIssue({
          code: 'custom',
          path: [index],
          message:
            options?.message ??
            `Duplicate ${options?.label ?? 'value'} found: ${String(value)}`,
        });
      } else {
        seen.set(value, index);
      }
    });
  };

export const uniqueArray = <T>(
  schema: z.ZodType<T>,
  options?: UniqueOptions<T>,
) => {
  return z.array(schema).superRefine(uniqueRefine(options)).min(1);
};
