import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from '@app/prisma';
import { AppConfigModule } from '@app/config';
import { OauthScopeModule } from './modules/oauth-scope/oauth-scope.module';
import { OauthClientModule } from './modules/oauth-client/oauth-client.module';

@Module({
  imports: [AppConfigModule, PrismaModule, OauthScopeModule, OauthClientModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
