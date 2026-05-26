import { OauthScopeCreateSchema } from './create-oauth-scope.dto';
import { createZodDto } from 'nestjs-zod';

export const OauthScopeUpdateSchema = OauthScopeCreateSchema.partial();

export class OauthScopeUpdateDto extends createZodDto(OauthScopeUpdateSchema) {}
