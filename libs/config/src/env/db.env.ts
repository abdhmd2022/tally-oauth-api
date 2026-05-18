import { registerAs } from '@nestjs/config';
import { DbConfig } from '../types';

export default registerAs<DbConfig>('db', () => ({
  url: process.env.DATABASE_URL!,
}));
