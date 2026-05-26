import { z } from 'zod';

export const createPasswordSchema = (label: string, max = 100, min = 8) =>
  z
    .string()
    .min(min, `${label} must be at least ${min} characters`)
    .max(max, `${label} cannot exceed ${max} characters`)
    .regex(/[a-z]/, `${label} must contain at least one lowercase letter`)
    .regex(/[A-Z]/, `${label} must contain at least one uppercase letter`)
    .regex(/[0-9]/, `${label} must contain at least one number`)
    .regex(/^\S*$/, `${label} must not contain spaces`)
    .regex(/[^a-zA-Z0-9]/, 'Must contain at least one special character');

export const PasswordSchema = createPasswordSchema('Password');

export const ClientSecretSchema = createPasswordSchema('Client Secret');
