import { DescriptionSchema, DisplayNameSchema, NameSchema } from '@app/common';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const OauthScopeCreateSchema = z.object({
  name: NameSchema,
  displayName: DisplayNameSchema,
  description: DescriptionSchema,
});

export class OauthScopeCreateDto extends createZodDto(OauthScopeCreateSchema) {}
