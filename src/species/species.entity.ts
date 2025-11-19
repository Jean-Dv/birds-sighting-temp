import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  schema: 'ADMINISTRADOR1',
  name: 'SPECIES',
})
export class Specie {
  @PrimaryGeneratedColumn({
    name: 'SPECIES_ID',
  })
  id: number;

  @Column({ length: 100, name: 'COMMON_NAME' })
  commonName: string;

  @Column({ length: 150, name: 'SCIENTIFIC_NAME' })
  scientificName: string;

  @Column({ length: 80, name: 'FAMILY' })
  family: string;

  @Column({ length: 50, name: 'MIGRATION_PATTERN' })
  migrationPattern: string;

  @Column({ length: 30, name: 'CONSERVATION_STATUS' })
  conservationStatus: string;

  @Column({ name: 'CREATED_AT' })
  createdAt: Date;

  @Column({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
