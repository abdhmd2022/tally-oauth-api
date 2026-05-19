import { CreateOauthScopeSchema } from './create-oauth-scope.dto';
import { createZodDto } from 'nestjs-zod';

export const UpdateOauthScopeSchema = CreateOauthScopeSchema.partial();

export class UpdateOauthScopeDto extends createZodDto(UpdateOauthScopeSchema) {}
