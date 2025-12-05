import { OrderStatus } from '../enums/order-status.enum';
import { OrderProductEntity } from './order-product.entity';
import { CustomerEntity } from './customer.entity';
import { ShippingAddressEntity } from './shipping-address.entity';
import { OrderPackageEntity } from './order-package.entity';
import { SellerEntity } from './seller.entity';
import { Money } from '../value-objects/money.vo';

/**
 * Entidade que representa um Pedido.
 * Esta é a entidade agregada central, refletindo o estado e as regras de negócio do pedido.
 */
export class OrderEntity {
  constructor(
    public readonly orderId: number,
    public readonly customer: CustomerEntity,
    public readonly shippingAddress: ShippingAddressEntity,
    public readonly seller: SellerEntity,
    public readonly orderPackage: OrderPackageEntity[],
  ) {}

  /**
   * Retorna o status do pedido, baseado no status do primeiro pacote.
   */
  get status(): OrderStatus {
    if (this.orderPackage && this.orderPackage.length > 0) {
      return this.orderPackage[0].status;
    }
    return OrderStatus.ABERTO;
  }

  /**
   * Retorna a data do pedido a partir do primeiro pacote.
   */
  get orderDate(): Date {
    if (this.orderPackage && this.orderPackage.length > 0) {
      return this.orderPackage[0].orderDatetime;
    }
    return new Date();
  }

  /**
   * Retorna todos os produtos do pedido, consolidados de todos os pacotes.
   */
  get products(): OrderProductEntity[] {
    if (!this.orderPackage || this.orderPackage.length === 0) {
      return [];
    }

    const allProducts: OrderProductEntity[] = [];
    this.orderPackage.forEach(pkg => {
      if (pkg.orderPackageItems && pkg.orderPackageItems.length > 0) {
        pkg.orderPackageItems.forEach(item => {
          allProducts.push(
            new OrderProductEntity(
              item.productId,
              item.sku,
              item.title,
              item.quantity,
              item.unitPrice,
              item.shippingModel,
              item.imageUrl,
              item.optimizedImageUrl,
            ),
          );
        });
      }
    });

    return allProducts;
  }

  /**
   * Retorna o valor total do pedido, somando os totais de todos os pacotes.
   */
  get totalPrice(): Money {
    if (!this.orderPackage || this.orderPackage.length === 0) {
      return Money.zero();
    }

    return this.orderPackage.reduce(
      (acc, pkg) => acc.add(pkg.totalPrice),
      Money.zero(),
    );
  }

  /**
   * Método de negócio para alterar o status do pedido.
   */
  public changeStatus(newStatus: OrderStatus): void {
    if (!this.orderPackage || this.orderPackage.length === 0) {
      throw new Error('Pedido não possui pacotes para atualizar o status.');
    }

    if (this.status === OrderStatus.FINALIZADO && newStatus === OrderStatus.ABERTO) {
      throw new Error('Não é permitido reabrir um pedido já finalizado.');
    }

    this.orderPackage.forEach(pkg => {
      pkg.status = newStatus;
    });
  }
}
