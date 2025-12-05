import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ShippingAddressModel } from './shipping-address.model';

@Entity('orders')
export class OrderModel {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  customerId!: string;

  @ManyToOne(() => ShippingAddressModel, address => address.orders)
  @JoinColumn({ name: 'shipping_address_id' })
  shippingAddress!: ShippingAddressModel;
  seller: any;
  customer: any;
  orderPackages: any;
}
