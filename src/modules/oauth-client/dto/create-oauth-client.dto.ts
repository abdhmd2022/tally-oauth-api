import {
  ClientSecretSchema,
  DescriptionSchema,
  NameSchema,
  uniqueArray,
  uniqueRefine,
} from '@app/common';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const UriSchema = z.object({
  name: NameSchema,
  uri: z.url(),
});

type UriDto = z.infer<typeof UriSchema>;

const uriValidation = z
  .array(UriSchema)
  .superRefine((items, ctx) => {
    uniqueRefine<UriDto>({ label: 'name', selector: (i) => i.name })(
      items,
      ctx,
    );
    uniqueRefine<UriDto>({ label: 'uri', selector: (i) => i.uri })(items, ctx);
  })
  .min(1);

export const CreateOauthClientSchema = z.object({
  clientSecret: ClientSecretSchema,
  name: NameSchema,
  description: DescriptionSchema,
  grantTypes: uniqueArray(
    z.enum(['authorization_code', 'refresh_token']),
  ).optional(),
  tokenExpiry: z.int().optional(),
  refreshTokenExpiry: z.int().optional(),
  rateLimit: z.int().optional(),
  redirectUris: uriValidation,
  scopes: uniqueArray(
    z.object({
      scopeId: z.uuid(),
    }),
  ),
});

export class CreateOauthClientDto extends createZodDto(
  CreateOauthClientSchema,
) {}
