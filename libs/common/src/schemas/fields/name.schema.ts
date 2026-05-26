import { z } from 'zod';

export const createNameSchema = (label: string, max = 100) =>
  z
    .string()
    .trim()
    .min(2, `${label} must be at least 2 characters`)
    .max(max, `${label} cannot exceed ${max} characters`);

export const NameSchema = createNameSchema('Name');

export const DisplayNameSchema = createNameSchema('Display Name');
