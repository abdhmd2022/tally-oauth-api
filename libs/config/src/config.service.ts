import { Injectable } from '@nestjs/common';
import { AppConfig, DbConfig } from './types';
import { ConfigService } from '@nestjs/config';
import { CONSTANTS } from './constants';

@Injectable()
export class AppConfigService {
  constructor(private readonly configService: ConfigService) {}
  get constants() {
    return CONSTANTS;
  }

  get app(): AppConfig {
    return this.configService.get<AppConfig>('appConfig')!;
  }

  get db(): DbConfig {
    return this.configService.get<DbConfig>('db')!;
  }
}
