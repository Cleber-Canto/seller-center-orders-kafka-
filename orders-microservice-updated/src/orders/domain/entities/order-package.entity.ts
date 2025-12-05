import { OrderStatus } from '@/orders/domain/enums/order-status.enum';
import { FreightType } from '@/orders/domain/enums/freight-type.enum';
import { Money } from '@/orders/domain/value-objects/money.vo';
import { OrderPackageItemEntity } from './order-package-item.entity';

/**
 * Entidade que representa um Pacote de Pedido.
 */
export class OrderPackageEntity {
  constructor(
    public readonly orderPackageId: number,
    private _status: OrderStatus, // ✅ tipado com enum
    public readonly orderDatetime: Date,
    public readonly deliveryDeadline: Date,
    public readonly newDeliveryDeadline: Date | null,
    public readonly discount: Money, // ✅ usando value object
    public readonly carrier: string,
    public readonly shippingType: FreightType, // ✅ usando enum
    public readonly shippingCost: Money, // ✅ usando value object
    public readonly commission: Money, // ✅ usando value object
    public readonly totalPrice: Money, // ✅ usando value object
    public readonly customerId: number,
    public readonly shippingAddressId: number,
    public readonly sellerId: number,
    public readonly orderId: number,
    public readonly orderPackageItems: OrderPackageItemEntity[],
  ) {}

  /**
   * Getter para expor o status externamente.
   */
  get status(): OrderStatus {
    return this._status;
  }

  /**
   * Setter para atualizar o status do pacote.
   */
  set status(newStatus: OrderStatus) {
    this._status = newStatus;
  }

  /**
   * Retorna o número total de itens no pacote.
   */
  get totalItems(): number {
    if (!this.orderPackageItems) {
      return 0;
    }
    return this.orderPackageItems.reduce((total, item) => total + item.quantity, 0);
  }
}
