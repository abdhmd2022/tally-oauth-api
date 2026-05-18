import { Injectable } from '@nestjs/common';
import { CreateOauthClientDto } from './dto/create-oauth-client.dto';
import { UpdateOauthClientDto } from './dto/update-oauth-client.dto';

@Injectable()
export class OauthClientService {
  create(createOauthClientDto: CreateOauthClientDto) {
    return 'This action adds a new oauthClient';
  }

  findAll() {
    return `This action returns all oauthClient`;
  }

  findOne(id: number) {
    return `This action returns a #${id} oauthClient`;
  }

  update(id: number, updateOauthClientDto: UpdateOauthClientDto) {
    return `This action updates a #${id} oauthClient`;
  }

  remove(id: number) {
    return `This action removes a #${id} oauthClient`;
  }
}
