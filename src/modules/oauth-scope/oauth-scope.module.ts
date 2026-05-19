import { Module } from '@nestjs/common';
import { OauthScopeService } from './oauth-scope.service';
import { OauthScopeRepository } from './oauth-scope.repository';
import { OauthScopeController } from './oauth-scope.controller';

@Module({
  controllers: [OauthScopeController],
  providers: [OauthScopeService, OauthScopeRepository],
})
export class OauthScopeModule {}
