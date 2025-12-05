import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { OrderPackageModel } from './order-package.model';

/**
 * Modelo de banco de dados para Item de Pacote de Pedido.
 */
@Entity('order_package_items')
export class OrderPackageItemModel {
  @PrimaryColumn({ name: 'product_id' })
  productId: number | undefined;

  @PrimaryColumn({ name: 'order_package_id' })
  orderPackageId: number | undefined;

  @Column()
  sku: string | undefined;

  @Column()
  title: string | undefined;

  @Column()
  quantity: number | undefined;

  @Column({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number | undefined;

  @Column({ name: 'total_item_price', type: 'decimal', precision: 10, scale: 2 })
  totalItemPrice: number | undefined;

  @Column({ name: 'image_url' })
  imageUrl: string | undefined;

  @Column({ name: 'optimized_image_url', nullable: true })
  optimizedImageUrl: string | undefined;

  @Column({ name: 'shipping_model' })
  shippingModel: string | undefined;

  @ManyToOne(() => OrderPackageModel, orderPackage => orderPackage.orderPackageItems)
  @JoinColumn({ name: 'order_package_id' })
  orderPackage: OrderPackageModel | undefined;
}
