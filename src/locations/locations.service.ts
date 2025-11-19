import { Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Location } from './locations.entity';
import { Pagination } from 'src/helpers/decorators/pagination-params.decorator';
import { Sorting } from 'src/helpers/decorators/sorting-params.decorator';
import { Filtering } from 'src/helpers/decorators/filtering-params.decorator';
import { PaginatedResource } from 'src/helpers/dtos/paginated-resouce.dto';
import { getOrder, getWhere } from 'src/helpers/typeorm';

export class LocationsService {
  constructor(
    @Inject('LOCATION_REPOSITORY')
    private repository: Repository<Location>,
  ) {}

  async findAll(
    { page, limit, size, offset }: Pagination,
    sort?: Sorting,
    filter?: Filtering,
  ): Promise<PaginatedResource<Partial<Location>>> {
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

  async findOne(id: number): Promise<Location | null> {
    return this.repository.findOne({ where: { id } });
  }

  async persist(location: Partial<Location>): Promise<Location> {
    return this.repository.save(location);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
