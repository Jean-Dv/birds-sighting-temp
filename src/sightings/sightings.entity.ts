import { Location } from 'src/locations/locations.entity';
import { Observer } from 'src/observers/observers.entity';
import { Specie } from 'src/species/species.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  ValueTransformer,
} from 'typeorm';

// Transformer para DATE
const dateTransformer: ValueTransformer = {
  to(value: Date | string): string | null {
    if (!value) return null;
    // Convertir a formato que Oracle entienda
    if (value instanceof Date) {
      return value.toISOString().split('T')[0]; // YYYY-MM-DD
    }
    return value;
  },
  from(value: any): Date | null {
    if (!value) return null;
    return new Date(value as string);
  },
};

// Transformer para TIME (como VARCHAR2 o TIMESTAMP)
const timeTransformer: ValueTransformer = {
  to(value: string): string | null {
    if (!value) return null;
    // Asegurar formato HH:MI:SS
    return value;
  },
  from(value: any): string | null {
    if (!value) return null;
    if (value instanceof Date) {
      return value.toTimeString().split(' ')[0]; // HH:MM:SS
    }
    return value as string;
  },
};

@Entity({
  schema: 'ADMINISTRADOR1',
  name: 'SIGHTING',
})
export class Sighting {
  @PrimaryGeneratedColumn({
    name: 'SIGHTING_ID',
  })
  id: number;

  @Column({ name: 'LOCATION_ID' })
  locationId: number;

  @Column({ name: 'SPECIES_ID' })
  speciesId: number;

  @Column({ name: 'OBSERVER_ID' })
  observerId: number;

  @ManyToOne(() => Specie)
  @JoinColumn({
    name: 'SPECIES_ID',
    foreignKeyConstraintName: 'FK_SIGHTING_SPECIES',
    referencedColumnName: 'id',
  })
  specie: object | null;

  @ManyToOne(() => Location)
  @JoinColumn({
    name: 'LOCATION_ID',
    foreignKeyConstraintName: 'FK_SIGHTING_LOCATION',
    referencedColumnName: 'id',
  })
  location: object | null;

  @ManyToOne(() => Observer)
  @JoinColumn({
    name: 'OBSERVER_ID',
    foreignKeyConstraintName: 'FK_SIGHTING_OBSERVER',
    referencedColumnName: 'id',
  })
  observer: object | null;

  @Column({ name: 'SIGHTING_DATE', type: 'date', transformer: dateTransformer })
  sightingDate: Date;

  @Column({
    name: 'SIGHTING_TIME',
    type: 'timestamp',
    transformer: timeTransformer,
  })
  sightingTime: string;

  @Column({ name: 'BIRD_COUNT' })
  birdCount: number;

  @Column({ name: 'WEATHER_CONDITIONS' })
  weatherConditions: string;

  @Column({ name: 'BEHAVIOR_OBSERVED' })
  behaviorObserved: string;

  @Column({ name: 'NOTES' })
  notes: string;

  @Column({ name: 'VERIFICATION_STATUS' })
  verificationStatus: string;

  @Column({ name: 'CREATED_AT' })
  createdAt: Date;

  @Column({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
