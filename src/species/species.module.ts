import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { specieProviders } from './species.providers';
import { SpeciesService } from './species.service';
import { SpeciesController } from './species.controller';

@Module({
  imports: [DatabaseModule],
  providers: [...specieProviders, SpeciesService],
  controllers: [SpeciesController],
})
export class SpeciesModule {}
