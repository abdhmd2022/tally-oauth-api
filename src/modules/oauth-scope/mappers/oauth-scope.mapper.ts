import { OAuthScope } from '@app/prisma';

export class OauthScopeMapper {
  static toResponse(scope: OAuthScope) {
    return {
      id: scope.id,
      name: scope.name,
      displayName: scope.displayName,
      description: scope.description,
    };
  }
}
