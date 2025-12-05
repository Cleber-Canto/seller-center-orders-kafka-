import { OrderPackageModel } from './order-package.model';
export declare class OrderPackageItemModel {
    productId: number | undefined;
    orderPackageId: number | undefined;
    sku: string | undefined;
    title: string | undefined;
    quantity: number | undefined;
    unitPrice: number | undefined;
    totalItemPrice: number | undefined;
    imageUrl: string | undefined;
    optimizedImageUrl: string | undefined;
    shippingModel: string | undefined;
    orderPackage: OrderPackageModel | undefined;
}
