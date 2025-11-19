import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { observerProviders } from './observers.providers';
import { ObserversController } from './observers.controller';
import { ObserverService } from './observers.service';

@Module({
  imports: [DatabaseModule],
  providers: [...observerProviders, ObserverService],
  controllers: [ObserversController],
})
export class ObserversModule {}
