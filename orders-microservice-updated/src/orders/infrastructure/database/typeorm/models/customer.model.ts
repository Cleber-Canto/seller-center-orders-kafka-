import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { OrderModel } from './order.model';

/**
 * Modelo de banco de dados para Cliente.
 */
@Entity('customers')
export class CustomerModel {
  @PrimaryColumn({ name: 'customer_id' })
  customerId!: string;

  @Column()
  name!: string;

  @Column()
  cpf!: string;

  @Column({ nullable: true, type: 'float' })
  rating!: number;

  @OneToMany(() => OrderModel, order => order.customer)
  orders!: OrderModel[];
}
