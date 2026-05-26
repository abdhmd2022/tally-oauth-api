import { PaginationSchema } from '@app/common';
import { OauthScopeCreateSchema } from './create-oauth-scope.dto';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const QueryOauthScopeSchema = z.intersection(
  PaginationSchema,
  OauthScopeCreateSchema.pick({ name: true, displayName: true }).partial(),
);

export class OauthScopeQueryDto extends createZodDto(QueryOauthScopeSchema) {}
