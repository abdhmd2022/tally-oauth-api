import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateOauthScopeSchema = z.object({
  name: z.string().min(3).max(100),
  displayName: z.string().min(3).max(100),
  description: z.string().max(250).nullable().optional(),
});

export class CreateOauthScopeDto extends createZodDto(CreateOauthScopeSchema) {}
