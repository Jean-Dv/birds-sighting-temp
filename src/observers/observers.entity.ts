import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  schema: 'ADMINISTRADOR1',
  name: 'OBSERVER',
})
export class Observer {
  @PrimaryGeneratedColumn({
    name: 'OBSERVER_ID',
  })
  id: number;

  @Column({ length: 80, name: 'FIRST_NAME' })
  firstName: string;

  @Column({ length: 80, name: 'LAST_NAME' })
  lastName: string;

  @Column({ length: 150, name: 'EMAIL' })
  email: string;

  @Column({ length: 20, name: 'PHONE_NUMBER' })
  phoneNumber: string;

  @Column({ length: 100, name: 'ORGANIZATION' })
  organization: string;

  @Column({ length: 50, name: 'CERTIFICATION_LEVEL' })
  certificationLevel: string;

  @Column({ name: 'CREATED_AT' })
  createdAt: Date;

  @Column({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
