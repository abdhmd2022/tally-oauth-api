import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { OauthScopeService } from './oauth-scope.service';
import {
  OauthScopeCreateDto,
  OauthScopeUpdateDto,
  OauthScopeFindAllResponseDto,
  OauthScopeQueryDto,
  OauthScopeResponseDto,
} from './dto';
import {
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('OAuth Scope')
@Controller('oauth-scope')
export class OauthScopeController {
  constructor(private readonly oauthScopeService: OauthScopeService) {}

  @Post()
  @ApiOperation({ summary: 'Create OAuth Scope' })
  @ApiResponse({
    status: 201,
    description: 'OAuth Scope Created',
    type: OauthScopeResponseDto,
  })
  create(@Body() data: OauthScopeCreateDto): Promise<OauthScopeResponseDto> {
    return this.oauthScopeService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'OAuth Scope get all' })
  @ApiOkResponse({ type: OauthScopeFindAllResponseDto })
  findAll(
    @Query() query: OauthScopeQueryDto,
  ): Promise<OauthScopeFindAllResponseDto> {
    return this.oauthScopeService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'OAuth Scope get by id' })
  @ApiOkResponse({ type: OauthScopeResponseDto })
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<OauthScopeResponseDto> {
    return this.oauthScopeService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'OAuth Scope update by id' })
  @ApiOkResponse({ type: OauthScopeResponseDto })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: OauthScopeUpdateDto,
  ): Promise<OauthScopeResponseDto> {
    return this.oauthScopeService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'OAuth Scope delete by id' })
  @ApiOkResponse({ type: OauthScopeResponseDto })
  remove(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<OauthScopeResponseDto> {
    return this.oauthScopeService.remove(id);
  }
}
