import { Module } from '@nestjs/common';
import { OauthScopeService } from './services/oauth-scope.service';

@Module({
  providers: [OauthScopeService],
})
export class OauthScopeModule {}
