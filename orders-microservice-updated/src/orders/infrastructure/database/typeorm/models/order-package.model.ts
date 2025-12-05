import { Entity, Column, PrimaryColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { OrderModel } from './order.model';
import { OrderPackageItemModel } from './order-package-item.model';

/**
 * Modelo de banco de dados para Pacote de Pedido.
 */
@Entity('order_packages')
export class OrderPackageModel {
  @PrimaryColumn({ name: 'order_package_id' })
  orderPackageId: number | undefined;

  @Column()
  status: string | undefined;

  @Column({ name: 'order_datetime', type: 'timestamp' })
  orderDatetime: Date | undefined;

  @Column({ name: 'delivery_deadline', type: 'date' })
  deliveryDeadline: Date | undefined;

  @Column({ name: 'new_delivery_deadline', type: 'date', nullable: true })
  newDeliveryDeadline: Date | undefined;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  discount: number | undefined;

  @Column()
  carrier: string | undefined;

  @Column({ name: 'shipping_type' })
  shippingType: string | undefined;

  @Column({ name: 'shipping_cost', type: 'decimal', precision: 10, scale: 2 })
  shippingCost: number | undefined;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  commission: number | undefined;

  @Column({ name: 'total_price', type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number | undefined;

  @Column({ name: 'customer_id' })
  customerId: number | undefined;

  @Column({ name: 'shipping_address_id' })
  shippingAddressId: number | undefined;

  @Column({ name: 'seller_id' })
  sellerId: number | undefined;

  @Column({ name: 'order_id' })
  orderId: number | undefined;

  @ManyToOne(() => OrderModel, order => order.orderPackages)
  @JoinColumn({ name: 'order_id' })
  order: OrderModel | undefined;

  @OneToMany(() => OrderPackageItemModel, item => item.orderPackage, { cascade: true })
  orderPackageItems: OrderPackageItemModel[] | undefined;
}
