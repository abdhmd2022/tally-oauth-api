import { registerAs } from '@nestjs/config';
import { AppConfig } from '../types';

export default registerAs<AppConfig>('appConfig', () => ({
  port: Number(process.env.PORT),
  mode: process.env.NODE_ENV!,
  corsOrigins: process.env.CORS_ORIGINS!.split(','),
}));
