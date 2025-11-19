import { Body, Controller, Delete, Get, Param, Put, Res } from '@nestjs/common';
import { Response } from 'express';
import {
  Filtering,
  FilteringParams,
} from 'src/helpers/decorators/filtering-params.decorator';
import {
  Pagination,
  PaginationParams,
} from 'src/helpers/decorators/pagination-params.decorator';
import {
  Sorting,
  SortingParams,
} from 'src/helpers/decorators/sorting-params.decorator';
import { LocationsService } from './locations.service';

@Controller('locations')
export class LocationsController {
  constructor(private readonly service: LocationsService) {}

  @Get()
  async findAll(
    @Res() res: Response,
    @PaginationParams() paginationParams: Pagination,
    @SortingParams(['name', 'country']) sort?: Sorting,
    @FilteringParams(['name', 'country', 'latitude', 'longitude', 'region'])
    filter?: Filtering,
  ): Promise<Response> {
    return res.status(200).json({
      success: true,
      data: await this.service.findAll(paginationParams, sort, filter),
    });
  }

  @Get('/:id')
  async findOne(
    @Res() res: Response,
    @Param('id') id: number,
  ): Promise<Response> {
    return res.status(200).json({
      success: true,
      data: await this.service.findOne(id),
    });
  }

  @Put('/:id')
  async createOrUpdate(
    @Res() res: Response,
    @Param('id') id: number,
    @Body() body: Partial<Location>,
  ): Promise<Response> {
    const location = await this.service.findOne(id);
    if (!location) {
      const location = await this.service.persist({
        id,
        ...body,
      });
      return res.status(201).json({
        success: true,
        data: location,
      });
    }
    const updatedLocation = await this.service.persist({
      ...location,
      ...body,
    });
    return res.status(200).json({
      success: true,
      data: updatedLocation,
    });
  }

  @Delete('/:id')
  async remove(
    @Res() res: Response,
    @Param('id') id: number,
  ): Promise<Response> {
    const location = await this.service.findOne(id);
    if (!location) {
      return res.status(404).json({
        success: false,
        message: 'Location not found',
      });
    }
    await this.service.remove(id);
    return res.status(200).json({
      success: true,
      message: 'Location deleted successfully',
    });
  }
}
