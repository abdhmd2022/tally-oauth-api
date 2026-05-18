import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../../../generated/prisma';
import { AppConfigService } from '@app/config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(private readonly configService: AppConfigService) {
    const adapter = new PrismaPg({
      connectionString: configService.db.url,
    });

    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    // Test connection
    const result = await this.$queryRaw`SELECT 1`;
    if (!result) {
      throw new Error('Connection test failed');
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
