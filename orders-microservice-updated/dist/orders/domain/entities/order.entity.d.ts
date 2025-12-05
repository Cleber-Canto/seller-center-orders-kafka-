import { OrderStatus } from '../enums/order-status.enum';
import { OrderProductEntity } from './order-product.entity';
import { CustomerEntity } from './customer.entity';
import { ShippingAddressEntity } from './shipping-address.entity';
import { OrderPackageEntity } from './order-package.entity';
import { SellerEntity } from './seller.entity';
import { Money } from '../value-objects/money.vo';
export declare class OrderEntity {
    readonly orderId: number;
    readonly customer: CustomerEntity;
    readonly shippingAddress: ShippingAddressEntity;
    readonly seller: SellerEntity;
    readonly orderPackage: OrderPackageEntity[];
    constructor(orderId: number, customer: CustomerEntity, shippingAddress: ShippingAddressEntity, seller: SellerEntity, orderPackage: OrderPackageEntity[]);
    get status(): OrderStatus;
    get orderDate(): Date;
    get products(): OrderProductEntity[];
    get totalPrice(): Money;
    changeStatus(newStatus: OrderStatus): void;
}
