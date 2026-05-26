import { Prisma, PrismaService } from '@app/prisma';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { PrismaIdBaseRepository } from './prisma-id-base.repository';
import { Delegate } from '../prisma.type';

@Injectable()
export abstract class PrismaNameBaseRepository<
  TDelegate extends Delegate,
  TCreateDto,
  TUpdateDto,
> extends PrismaIdBaseRepository<TDelegate, TCreateDto, TUpdateDto> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }

  protected validateModel() {
    super.validateModel();

    if (!(this.model as any).fields.name)
      throw new NotAcceptableException('Model does not have "name" field');

    if (!((this.model as any).fields.name.typeName === 'String'))
      throw new NotAcceptableException("Model 'name' column should be string");
  }

  async findByName<
    TArgs extends Omit<Prisma.Args<TDelegate, 'findUnique'>, 'where'>,
  >(
    name: string,
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'findUnique'>> {
    return await (this.model as any).findUnique({ where: { name }, ...args });
  }

  async existsByName(name: string): Promise<boolean> {
    const count = await (this.model as any).count({
      where: { name },
    });

    return count > 0;
  }
}
