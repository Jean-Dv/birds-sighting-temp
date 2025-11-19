import { Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Sighting } from './sightings.entity';
import { Pagination } from 'src/helpers/decorators/pagination-params.decorator';
import { Sorting } from 'src/helpers/decorators/sorting-params.decorator';
import { Filtering } from 'src/helpers/decorators/filtering-params.decorator';
import { PaginatedResource } from 'src/helpers/dtos/paginated-resouce.dto';
import { getOrder, getWhere } from 'src/helpers/typeorm';

export class SightingService {
  constructor(
    @Inject('SIGHTING_REPOSITORY')
    private repository: Repository<Sighting>,
  ) {}

  async findAll(
    { page, limit, size, offset }: Pagination,
    sort?: Sorting,
    filter?: Filtering,
  ): Promise<PaginatedResource<Partial<Sighting>>> {
    const where = getWhere(filter);
    const order = getOrder(sort);

    const [items, total] = await this.repository.findAndCount({
      where,
      order,
      skip: offset,
      take: limit,
      relations: ['location', 'observer', 'specie'],
    });

    return {
      items,
      total,
      page,
      size,
    };
  }

  async findOne(id: number, withRelations?: boolean): Promise<Sighting | null> {
    return this.repository.findOne({
      where: { id },
      relations: withRelations ? ['location', 'observer', 'specie'] : [],
    });
  }

  async persist(sighting: Partial<Sighting>): Promise<Sighting> {
    return this.repository.save(sighting);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
