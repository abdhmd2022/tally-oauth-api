import z from 'zod';
import { OauthScopeCreateSchema } from './create-oauth-scope.dto';
import { createZodDto } from 'nestjs-zod';
import { SuccessResponseSchema } from '@app/common/schemas/base';
import { PaginationResponseSchema } from '@app/common/schemas/base/pagination-response.schema';

export const OauthScopeResponseSchema = OauthScopeCreateSchema.extend({
  id: z.uuid(),
});

export const OauthScopeSuccessResponseSchema = SuccessResponseSchema(
  OauthScopeResponseSchema,
);

export class OauthScopeResponseDto extends createZodDto(
  OauthScopeSuccessResponseSchema,
) {}

export const OauthScopeAllSuccessResponseSchema = PaginationResponseSchema(
  OauthScopeResponseSchema,
);

export class OauthScopeFindAllResponseDto extends createZodDto(
  OauthScopeAllSuccessResponseSchema,
) {}
