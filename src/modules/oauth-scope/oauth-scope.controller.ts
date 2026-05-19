import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { OauthScopeService } from './oauth-scope.service';
import { CreateOauthScopeDto, UpdateOauthScopeDto } from './dto';
import { ParamIdDto } from 'src/common';

@Controller('oauth-scope')
export class OauthScopeController {
  constructor(private readonly oauthScopeService: OauthScopeService) {}

  @Post()
  create(@Body() data: CreateOauthScopeDto) {
    return this.oauthScopeService.create(data);
  }

  @Get()
  findAll() {
    return this.oauthScopeService.findAll();
  }

  @Get(':id')
  findOne(@Param() { id }: ParamIdDto) {
    return this.oauthScopeService.findOne(id);
  }

  @Patch(':id')
  update(@Param() { id }: ParamIdDto, @Body() data: UpdateOauthScopeDto) {
    return this.oauthScopeService.update(id, data);
  }

  @Delete(':id')
  remove(@Param() { id }: ParamIdDto) {
    return this.oauthScopeService.remove(id);
  }
}
