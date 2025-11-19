import { Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Specie } from './species.entity';
import { Pagination } from 'src/helpers/decorators/pagination-params.decorator';
import { Sorting } from 'src/helpers/decorators/sorting-params.decorator';
import { Filtering } from 'src/helpers/decorators/filtering-params.decorator';
import { PaginatedResource } from 'src/helpers/dtos/paginated-resouce.dto';
import { getOrder, getWhere } from 'src/helpers/typeorm';

export class SpeciesService {
  constructor(
    @Inject('SPECIE_REPOSITORY')
    private repository: Repository<Specie>,
  ) {}

  async findAll(
    { page, limit, size, offset }: Pagination,
    sort?: Sorting,
    filter?: Filtering,
  ): Promise<PaginatedResource<Partial<Specie>>> {
    const where = getWhere(filter);
    const order = getOrder(sort);

    const [items, total] = await this.repository.findAndCount({
      where,
      order,
      skip: offset,
      take: limit,
    });

    return {
      items,
      total,
      page,
      size,
    };
  }

  async findOne(id: number): Promise<Specie | null> {
    return this.repository.findOne({ where: { id } });
  }

  async persist(specie: Partial<Specie>): Promise<Specie> {
    return this.repository.save(specie);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
