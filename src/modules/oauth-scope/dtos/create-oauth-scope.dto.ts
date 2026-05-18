import { z } from 'zod';

export const CreateOauthScopeSchema = z.object();

export type CreateOauthScopeDto = z.infer<typeof CreateOauthScopeSchema>;
