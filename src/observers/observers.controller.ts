import { Body, Controller, Delete, Get, Param, Put, Res } from '@nestjs/common';
import { ObserverService } from './observers.service';
import {
  Pagination,
  PaginationParams,
} from 'src/helpers/decorators/pagination-params.decorator';
import {
  Sorting,
  SortingParams,
} from 'src/helpers/decorators/sorting-params.decorator';
import {
  Filtering,
  FilteringParams,
} from 'src/helpers/decorators/filtering-params.decorator';
import { Response } from 'express';
import { Observer } from './observers.entity';

@Controller('observers')
export class ObserversController {
  constructor(private readonly service: ObserverService) {}

  @Get()
  async findAll(
    @PaginationParams() paginationParams: Pagination,
    @SortingParams(['createdAt']) sort?: Sorting,
    @FilteringParams(['organization', 'certificationLevel'])
    filter?: Filtering,
  ): Promise<{ success: boolean; data: any }> {
    return {
      success: true,
      data: await this.service.findAll(paginationParams, sort, filter),
    };
  }

  @Get('/:id')
  async findOne(
    @Param('id') id: number,
    @Res() res: Response,
  ): Promise<Response> {
    const observer = await this.service.findOne(id);

    if (!observer) {
      return res.status(404).json({
        success: false,
        message: 'Observer not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: observer,
    });
  }

  @Put('/:id')
  async createOrUpdate(
    @Res() res: Response,
    @Param('id') id: number,
    @Body() body: Partial<Observer>,
  ): Promise<Response> {
    const observer = await this.service.findOne(id);
    if (!observer) {
      const newObserver = await this.service.persist({
        id,
        ...body,
      });
      return res.status(201).json({
        success: true,
        data: newObserver,
      });
    }
    const updatedObserver = await this.service.persist({
      ...observer,
      ...body,
    });
    return res.status(200).json({
      success: true,
      data: updatedObserver,
    });
  }

  @Delete('/:id')
  async remove(
    @Res() res: Response,
    @Param('id') id: number,
  ): Promise<Response> {
    const observer = await this.service.findOne(id);
    if (!observer) {
      return res.status(404).json({
        success: false,
        message: 'Observer not found',
      });
    }
    await this.service.remove(id);
    return res.status(200).json({
      success: true,
      message: 'Observer deleted successfully',
    });
  }
}
