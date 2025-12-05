import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { OrderModel } from './order.model';

@Entity('shipping_address')
export class ShippingAddressModel {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  street!: string;

  @Column()
  city!: string;

  @Column()
  zip!: string;

  @OneToMany(() => OrderModel, order => order.shippingAddress)
  orders!: OrderModel[];
    number: string;
    zipCode: string;
    state: string;
}
