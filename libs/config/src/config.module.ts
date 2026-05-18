import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './validation';
import { appConfig, dbConfig } from './env';
import { AppConfigService } from './config.service';

const ENV = process.env.NODE_ENV?.trim();

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !ENV || ENV === 'production' ? '.env' : `.env.${ENV}`,
      load: [appConfig, dbConfig],
      validate: validateEnv,
    }),
  ],
  exports: [AppConfigService],
  providers: [AppConfigService],
})
export class AppConfigModule {}
