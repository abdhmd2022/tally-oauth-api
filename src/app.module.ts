import { Module } from '@nestjs/common';
import { PrismaModule } from '@app/prisma';
import { AppConfigModule } from '@app/config';
import { OauthScopeModule } from './modules/oauth-scope/oauth-scope.module';
import { OauthClientModule } from './modules/oauth-client/oauth-client.module';

@Module({
  imports: [AppConfigModule, PrismaModule, OauthScopeModule, OauthClientModule],
})
export class AppModule {}
