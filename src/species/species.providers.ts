import { DataSource } from 'typeorm';
import { Specie } from './species.entity';

export const specieProviders = [
  {
    provide: 'SPECIE_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Specie),
    inject: ['DATA_SOURCE'],
  },
];
