import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  schema: 'ADMINISTRADOR1',
  name: 'LOCATION',
})
export class Location {
  @PrimaryGeneratedColumn({
    name: 'LOCATION_ID',
  })
  id: number;

  @Column({
    length: 200,
    name: 'LOCATION_NAME',
  })
  name: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 6,
    name: 'LATITUDE',
  })
  latitude: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 6,
    name: 'LONGITUDE',
  })
  longitude: number;

  @Column({
    length: 100,
    name: 'REGION',
  })
  region: string;

  @Column({
    length: 100,
    name: 'COUNTRY',
  })
  country: string;

  @Column({
    length: 80,
    name: 'HABITAT_TYPE',
  })
  habitatType: string;

  @Column({
    length: 500,
    name: 'DESCRIPTION',
  })
  description: string;

  @Column({ name: 'CREATED_AT' })
  createdAt: Date;

  @Column({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
