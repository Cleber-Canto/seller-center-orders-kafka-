"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderPackageItemEntity = void 0;
class OrderPackageItemEntity {
    constructor(productId, sku, title, quantity, unitPrice, totalItemPrice, imageUrl, optimizedImageUrl, shippingModel) {
        this.productId = productId;
        this.sku = sku;
        this.title = title;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.totalItemPrice = totalItemPrice;
        this.imageUrl = imageUrl;
        this.optimizedImageUrl = optimizedImageUrl;
        this.shippingModel = shippingModel;
    }
}
exports.OrderPackageItemEntity = OrderPackageItemEntity;
//# sourceMappingURL=order-package-item.entity.js.map