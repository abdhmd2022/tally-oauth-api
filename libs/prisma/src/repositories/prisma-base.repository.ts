import { Prisma, PrismaService } from '@app/prisma';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { Delegate } from '../prisma.type';

export type FindAllResponse<T> = {
  meta: {
    limit: number;
    totalItems: number;
    firstPage: number;
    previousPage: number;
    currentPage: number;
    nextPage: number;
    lastPage: number;
  };

  data: T;
};

@Injectable()
export abstract class PrismaBaseRepository<
  TDelegate extends Delegate,
  TCreateDto,
> {
  constructor(protected readonly prisma: PrismaService) {
    this.validateModel();
  }

  protected abstract readonly model: TDelegate;

  protected validateModel() {
    if (!this.model) throw new NotAcceptableException('Model not found');

    if (!this.model.fields)
      throw new NotAcceptableException('Model fields not found');
  }

  async create<TArgs extends Omit<Prisma.Args<TDelegate, 'create'>, 'data'>>(
    data: TCreateDto,
    args?: TArgs,
  ): Promise<Prisma.Result<TDelegate, TArgs, 'create'>> {
    return await this.model.create({ data, ...args });
  }

  async findAll<
    TArgs extends Omit<Prisma.Args<TDelegate, 'findMany'>, 'skip' | 'take'>,
  >(
    args?: TArgs,
    page: number = 1,
    limit: number = 10,
  ): Promise<FindAllResponse<Prisma.Result<TDelegate, TArgs, 'findMany'>>> {
    const skip = (page - 1) * limit;
    const take = limit;

    const data = await this.model.findMany({ ...args, skip, take });
    const totalItems = await this.model.count({ where: args?.where });

    const lastPage = Math.max(Math.ceil(totalItems / limit), 1);

    return {
      data,
      meta: {
        limit,
        totalItems,
        firstPage: 1,
        previousPage: page > 1 ? page - 1 : 1,
        currentPage: page,
        nextPage: page < lastPage ? page + 1 : lastPage,
        lastPage,
      },
    };
  }
}
