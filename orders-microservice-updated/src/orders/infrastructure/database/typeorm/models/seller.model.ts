import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { OrderModel } from './order.model';

/**
 * Modelo de banco de dados para Vendedor.
 */
@Entity('sellers')
export class SellerModel {
  @PrimaryColumn({ name: 'seller_id' })
  sellerId: string | undefined;

  @Column({ name: 'seller_name' })
  sellerName: string | undefined;

  @Column({ name: 'cpf_cnpj' })
  cpfCnpj: string | undefined;

  @OneToMany(() => OrderModel, order => order.seller)
  orders: OrderModel[] | undefined;
}
