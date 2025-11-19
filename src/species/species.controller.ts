import { Body, Controller, Delete, Get, Param, Put, Res } from '@nestjs/common';
import { SpeciesService } from './species.service';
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
import { Specie } from './species.entity';
import { Response } from 'express';

@Controller('species')
export class SpeciesController {
  constructor(private readonly service: SpeciesService) {}

  @Get()
  async findAll(
    @PaginationParams() paginationParams: Pagination,
    @SortingParams(['commonName', 'scientificName']) sort?: Sorting,
    @FilteringParams(['family', 'migrationPattern', 'conservationStatus'])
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
    const specie = await this.service.findOne(id);

    if (!specie) {
      return res.status(404).json({
        success: false,
        message: 'Specie not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: specie,
    });
  }

  @Put('/:id')
  async createOrUpdate(
    @Res() res: Response,
    @Param('id') id: number,
    @Body() body: Partial<Specie>,
  ): Promise<Response> {
    const specie = await this.service.findOne(id);
    if (!specie) {
      const newSpecie = await this.service.persist({
        id,
        ...body,
      });
      return res.status(201).json({
        success: true,
        data: newSpecie,
      });
    }
    const updatedSpecie = await this.service.persist({
      ...specie,
      ...body,
    });
    return res.status(200).json({
      success: true,
      data: updatedSpecie,
    });
  }

  @Delete('/:id')
  async remove(
    @Res() res: Response,
    @Param('id') id: number,
  ): Promise<Response> {
    const specie = await this.service.findOne(id);
    if (!specie) {
      return res.status(404).json({
        success: false,
        message: 'Specie not found',
      });
    }
    await this.service.remove(id);
    return res.status(200).json({
      success: true,
      message: 'Specie deleted successfully',
    });
  }
}
