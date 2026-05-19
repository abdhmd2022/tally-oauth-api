import { Prisma, PrismaService } from '@app/prisma';
import { Injectable, NotAcceptableException } from '@nestjs/common';

@Injectable()
export abstract class PrismaBaseRepository<TDelegate, TCreateDto> {
  constructor(protected readonly prisma: PrismaService) {
    this.validateModel();
  }

  protected abstract readonly model: TDelegate;

  protected validateModel() {
    if (!this.model) throw new NotAcceptableException('Model not found');

    if (!(this.model as any).fields)
      throw new NotAcceptableException('Model fields not found');
  }

  async create<TArgs extends Omit<Prisma.Args<TDelegate, 'create'>, 'data'>>(
    data: TCreateDto,
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'create'>> {
    return await (this.model as any).create({ data, ...args });
  }

  async findAll<TArgs extends Prisma.Args<TDelegate, 'findMany'>>(
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'findMany'>> {
    return await (this.model as any).findMany({ ...args });
  }
}
