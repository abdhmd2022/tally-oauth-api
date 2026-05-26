import { createNameSchema } from './name.schema';

export const DescriptionSchema = createNameSchema('Description', 250)
  .nullable()
  .optional();
