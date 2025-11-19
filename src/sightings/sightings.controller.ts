import { Body, Controller, Delete, Get, Param, Put, Res } from '@nestjs/common';
import { SightingService } from './sightings.service';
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
import { Sighting } from './sightings.entity';

@Controller('sightings')
export class SightingsController {
  constructor(private readonly service: SightingService) {}

  @Get()
  async findAll(
    @PaginationParams() paginationParams: Pagination,
    @SortingParams(['createdAt']) sort?: Sorting,
    @FilteringParams([
      'birdCount',
      'weatherCondition',
      'locationId',
      'observerId',
      'speciesId',
    ])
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
    const sighting = await this.service.findOne(id, true);

    if (!sighting) {
      return res.status(404).json({
        success: false,
        message: 'Sighting not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: sighting,
    });
  }

  @Put('/:id')
  async createOrUpdate(
    @Res() res: Response,
    @Param('id') id: number,
    @Body() body: Partial<Sighting>,
  ): Promise<Response> {
    const sighting = await this.service.findOne(id);
    if (!sighting) {
      const newSighting = await this.service.persist({
        id,
        ...body,
      });
      return res.status(201).json({
        success: true,
        data: newSighting,
      });
    }
    const updatedSighting = await this.service.persist({
      ...sighting,
      ...body,
    });
    return res.status(200).json({
      success: true,
      data: updatedSighting,
    });
  }

  @Delete('/:id')
  async delete(
    @Res() res: Response,
    @Param('id') id: number,
  ): Promise<Response> {
    const sighting = await this.service.findOne(id);
    if (!sighting) {
      return res.status(404).json({
        success: false,
        message: 'Sighting not found',
      });
    }
    await this.service.remove(id);
    return res.status(200).json({
      success: true,
      message: 'Sighting deleted successfully',
    });
  }
}
