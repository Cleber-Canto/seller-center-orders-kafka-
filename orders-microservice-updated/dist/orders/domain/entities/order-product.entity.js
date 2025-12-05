"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderProductEntity = void 0;
class OrderProductEntity {
    constructor(productId, sku, title, quantity, unitPrice, shippingModel, imageUrl, optimizedImageUrl) {
        this.productId = productId;
        this.sku = sku;
        this.title = title;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.shippingModel = shippingModel;
        this.imageUrl = imageUrl;
        this.optimizedImageUrl = optimizedImageUrl;
    }
    get totalPrice() {
        return this.quantity * this.unitPrice;
    }
}
exports.OrderProductEntity = OrderProductEntity;
//# sourceMappingURL=order-product.entity.js.map