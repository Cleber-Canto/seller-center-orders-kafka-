import { OrderStatus } from '@/orders/domain/enums/order-status.enum';
import { FreightType } from '@/orders/domain/enums/freight-type.enum';
import { Money } from '@/orders/domain/value-objects/money.vo';
import { OrderPackageItemEntity } from './order-package-item.entity';
export declare class OrderPackageEntity {
    readonly orderPackageId: number;
    private _status;
    readonly orderDatetime: Date;
    readonly deliveryDeadline: Date;
    readonly newDeliveryDeadline: Date | null;
    readonly discount: Money;
    readonly carrier: string;
    readonly shippingType: FreightType;
    readonly shippingCost: Money;
    readonly commission: Money;
    readonly totalPrice: Money;
    readonly customerId: number;
    readonly shippingAddressId: number;
    readonly sellerId: number;
    readonly orderId: number;
    readonly orderPackageItems: OrderPackageItemEntity[];
    constructor(orderPackageId: number, _status: OrderStatus, orderDatetime: Date, deliveryDeadline: Date, newDeliveryDeadline: Date | null, discount: Money, carrier: string, shippingType: FreightType, shippingCost: Money, commission: Money, totalPrice: Money, customerId: number, shippingAddressId: number, sellerId: number, orderId: number, orderPackageItems: OrderPackageItemEntity[]);
    get status(): OrderStatus;
    set status(newStatus: OrderStatus);
    get totalItems(): number;
}
