import { DataSource } from 'typeorm';
import { Sighting } from './sightings.entity';

export const sightingProviders = [
  {
    provide: 'SIGHTING_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Sighting),
    inject: ['DATA_SOURCE'],
  },
];
