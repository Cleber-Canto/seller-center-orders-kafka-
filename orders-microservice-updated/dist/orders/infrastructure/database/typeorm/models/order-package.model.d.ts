import { OrderModel } from './order.model';
import { OrderPackageItemModel } from './order-package-item.model';
export declare class OrderPackageModel {
    orderPackageId: number | undefined;
    status: string | undefined;
    orderDatetime: Date | undefined;
    deliveryDeadline: Date | undefined;
    newDeliveryDeadline: Date | undefined;
    discount: number | undefined;
    carrier: string | undefined;
    shippingType: string | undefined;
    shippingCost: number | undefined;
    commission: number | undefined;
    totalPrice: number | undefined;
    customerId: number | undefined;
    shippingAddressId: number | undefined;
    sellerId: number | undefined;
    orderId: number | undefined;
    order: OrderModel | undefined;
    orderPackageItems: OrderPackageItemModel[] | undefined;
}
