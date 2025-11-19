import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { SpeciesModule } from './species/species.module';
import { LocationsModule } from './locations/locations.module';
import { ObserversModule } from './observers/observers.module';
import { SightingsModule } from './sightings/sightings.module';

@Module({
  imports: [DatabaseModule, SpeciesModule, LocationsModule, ObserversModule, SightingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
