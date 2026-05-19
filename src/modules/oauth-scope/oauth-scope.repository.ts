import { PrismaService } from '@app/prisma';
import { Injectable } from '@nestjs/common';
import { CreateOauthScopeDto, UpdateOauthScopeDto } from './dto';
import { Prisma, PrismaNameBaseRepository } from '@app/prisma';

@Injectable()
export class OauthScopeRepository extends PrismaNameBaseRepository<
  Prisma.OAuthScopeDelegate,
  CreateOauthScopeDto,
  UpdateOauthScopeDto
> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }

  get model(): Prisma.OAuthScopeDelegate {
    return this.prisma.oAuthScope;
  }
}
