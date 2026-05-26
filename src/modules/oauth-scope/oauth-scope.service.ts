import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OauthScopeRepository } from './oauth-scope.repository';
import {
  OauthScopeCreateDto,
  OauthScopeUpdateDto,
  OauthScopeFindAllResponseDto,
  OauthScopeResponseDto,
  OauthScopeQueryDto,
} from './dto';

@Injectable()
export class OauthScopeService {
  constructor(private readonly oauthScopeRepo: OauthScopeRepository) {}

  private select = {
    id: true,
    name: true,
    displayName: true,
    description: true,
  };

  async create(data: OauthScopeCreateDto): Promise<OauthScopeResponseDto> {
    const exists = await this.oauthScopeRepo.existsByName(data.name);

    if (exists) {
      throw new ConflictException('Scope already exists');
    }

    const result = await this.oauthScopeRepo.create(data, {
      select: this.select,
    });

    return {
      success: true,
      message: 'OAuth Scope created successfully',
      data: result,
    };
  }

  async update(
    id: string,
    data: OauthScopeUpdateDto,
  ): Promise<OauthScopeResponseDto> {
    if (data.name) {
      const exists = await this.oauthScopeRepo.findByName(data.name);

      if (exists && id !== exists.id) {
        throw new ConflictException('Scope already exists');
      }
    }

    const result = await this.oauthScopeRepo.updateById(id, data, {
      select: this.select,
    });

    return {
      success: true,
      message: 'OAuth Scope updated successfully',
      data: result,
    };
  }

  async findOne(id: string): Promise<OauthScopeResponseDto> {
    const data = await this.oauthScopeRepo.findById(id, {
      select: this.select,
    });

    if (!data) throw new NotFoundException(`Scope with ${id} not found`);

    return { success: true, data };
  }

  async findAll(
    query: OauthScopeQueryDto,
  ): Promise<OauthScopeFindAllResponseDto> {
    const { page, limit, ...where } = query;

    const result = await this.oauthScopeRepo.findAll(
      { select: this.select, where },
      page,
      limit,
    );

    return { success: true, ...result };
  }

  async remove(id: string): Promise<OauthScopeResponseDto> {
    const data = await this.oauthScopeRepo.deleteById(id, {
      select: this.select,
    });

    return { success: true, message: 'OAuth Scope deleted successfully', data };
  }
}
