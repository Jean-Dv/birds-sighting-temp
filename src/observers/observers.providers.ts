import { DataSource } from 'typeorm';
import { Observer } from './observers.entity';

export const observerProviders = [
  {
    provide: 'OBSERVER_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Observer),
    inject: ['DATA_SOURCE'],
  },
];
