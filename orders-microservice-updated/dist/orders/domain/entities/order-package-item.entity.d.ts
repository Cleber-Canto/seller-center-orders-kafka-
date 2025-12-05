export declare class OrderPackageItemEntity {
    readonly productId: number;
    readonly sku: string;
    readonly title: string;
    readonly quantity: number;
    readonly unitPrice: number;
    readonly totalItemPrice: number;
    readonly imageUrl: string;
    readonly optimizedImageUrl: string;
    readonly shippingModel: string;
    constructor(productId: number, sku: string, title: string, quantity: number, unitPrice: number, totalItemPrice: number, imageUrl: string, optimizedImageUrl: string, shippingModel: string);
}
