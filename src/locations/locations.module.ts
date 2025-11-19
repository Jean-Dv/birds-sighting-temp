import { Module } from '@nestjs/common';
import { LocationsController } from './locations.controller';
import { DatabaseModule } from 'src/database/database.module';
import { locationProviders } from './locations.providers';
import { LocationsService } from './locations.service';

@Module({
  imports: [DatabaseModule],
  providers: [...locationProviders, LocationsService],
  controllers: [LocationsController],
})
export class LocationsModule {}
