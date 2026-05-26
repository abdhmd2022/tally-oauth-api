import { Prisma, PrismaService } from '@app/prisma';
import {
  Injectable,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaBaseRepository } from './prisma-base.repository';
import { Delegate } from '../prisma.type';

@Injectable()
export abstract class PrismaIdBaseRepository<
  TDelegate extends Delegate,
  TCreateDto,
  TUpdateDto,
> extends PrismaBaseRepository<TDelegate, TCreateDto> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }

  protected validateModel() {
    super.validateModel();

    if (!(this.model as any).fields.id)
      throw new NotAcceptableException('Model does not have "id" field');

    if (!((this.model as any).fields.id.typeName === 'String'))
      throw new NotAcceptableException("Model 'id' column should be string");
  }

  async findById<
    TArgs extends Omit<Prisma.Args<TDelegate, 'findUnique'>, 'where'>,
  >(
    id: string,
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'findUnique'>> {
    return await (this.model as any).findUnique({ where: { id }, ...args });
  }

  async deleteById<
    TArgs extends Omit<Prisma.Args<TDelegate, 'delete'>, 'where'>,
  >(
    id: string,
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'delete'>> {
    const exists = await this.findById(id);

    if (!exists)
      throw new NotFoundException('No record was found for a delete');

    return await (this.model as any).delete({ where: { id }, ...args });
  }

  async updateById<
    TArgs extends Omit<Prisma.Args<TDelegate, 'update'>, 'where' | 'data'>,
  >(
    id: string,
    data: TUpdateDto,
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'update'>> {
    const exists = await this.findById(id);

    if (!exists)
      throw new NotFoundException('No record was found for an update');

    return await (this.model as any).update({ where: { id }, data, ...args });
  }
}
