import { envSchema } from './env.schema';

export function validateEnv(config: Record<string, unknown>) {
  const parsed = envSchema.safeParse(config);

  if (!parsed.success) {
    console.error('Invalid environment variables:', parsed.error.issues);

    throw new Error('Environment validation failed');
  }

  return parsed.data;
}
