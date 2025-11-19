import { Module } from '@nestjs/common';
import { SightingsController } from './sightings.controller';
import { DatabaseModule } from 'src/database/database.module';
import { sightingProviders } from './sightings.providers';
import { SightingService } from './sightings.service';

@Module({
  imports: [DatabaseModule],
  providers: [...sightingProviders, SightingService],
  controllers: [SightingsController],
})
export class SightingsModule {}
