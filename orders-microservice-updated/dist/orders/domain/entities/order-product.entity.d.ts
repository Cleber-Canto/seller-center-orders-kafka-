export declare class OrderProductEntity {
    readonly productId: number;
    readonly sku: string;
    readonly title: string;
    readonly quantity: number;
    readonly unitPrice: number;
    readonly shippingModel: string;
    readonly imageUrl: string;
    readonly optimizedImageUrl: string;
    constructor(productId: number, sku: string, title: string, quantity: number, unitPrice: number, shippingModel: string, imageUrl: string, optimizedImageUrl: string);
    get totalPrice(): number;
}
