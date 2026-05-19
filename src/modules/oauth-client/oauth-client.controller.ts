import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { OauthClientService } from './oauth-client.service';
import { CreateOauthClientDto } from './dto/create-oauth-client.dto';
import { UpdateOauthClientDto } from './dto/update-oauth-client.dto';

@Controller('oauth-client')
export class OauthClientController {
  constructor(private readonly oauthClientService: OauthClientService) {}

  @Post()
  create(@Body() createOauthClientDto: CreateOauthClientDto) {
    return this.oauthClientService.create(createOauthClientDto);
  }

  @Get()
  findAll() {
    return this.oauthClientService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.oauthClientService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateOauthClientDto: UpdateOauthClientDto,
  ) {
    return this.oauthClientService.update(+id, updateOauthClientDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.oauthClientService.remove(+id);
  }
}
