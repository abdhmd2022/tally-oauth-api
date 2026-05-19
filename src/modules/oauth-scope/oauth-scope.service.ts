import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OauthScopeRepository } from './oauth-scope.repository';
import { CreateOauthScopeDto, UpdateOauthScopeDto } from './dto';
import { OauthScopeMapper } from './mappers';

@Injectable()
export class OauthScopeService {
  constructor(private readonly oauthScopeRepo: OauthScopeRepository) {}

  async create(data: CreateOauthScopeDto) {
    const exists = await this.oauthScopeRepo.existsByName(data.name);

    if (exists) {
      throw new ConflictException('Scope already exists');
    }

    const scope = await this.oauthScopeRepo.create(data);

    return OauthScopeMapper.toResponse(scope);
  }

  async update(id: string, data: UpdateOauthScopeDto) {
    if (data.name) {
      const exists = await this.oauthScopeRepo.findByName(data.name);

      if (exists && id !== exists.id) {
        throw new ConflictException('Scope already exists');
      }
    }

    const scope = await this.oauthScopeRepo.updateById(id, data);

    return OauthScopeMapper.toResponse(scope);
  }

  async findOne(id: string) {
    const data = await this.oauthScopeRepo.findById(id);

    if (!data) throw new NotFoundException(`Scope with ${id} not found`);

    return OauthScopeMapper.toResponse(data);
  }

  async findAll() {
    const data = await this.oauthScopeRepo.findAll();

    return data.map((scope) => OauthScopeMapper.toResponse(scope));
  }

  async remove(id: string) {
    const scope = await this.oauthScopeRepo.deleteById(id);

    return {
      message: 'OAuth Scope deleted successfully',
      data: OauthScopeMapper.toResponse(scope),
    };
  }
}
