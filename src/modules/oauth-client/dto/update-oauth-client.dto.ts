import { PartialType } from '@nestjs/mapped-types';
import { CreateOauthClientDto } from './create-oauth-client.dto';

export class UpdateOauthClientDto extends PartialType(CreateOauthClientDto) {}
