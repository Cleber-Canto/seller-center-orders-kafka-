"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderPackageItemModel = void 0;
const typeorm_1 = require("typeorm");
const order_package_model_1 = require("./order-package.model");
let OrderPackageItemModel = class OrderPackageItemModel {
};
exports.OrderPackageItemModel = OrderPackageItemModel;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'product_id' }),
    __metadata("design:type", Number)
], OrderPackageItemModel.prototype, "productId", void 0);
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'order_package_id' }),
    __metadata("design:type", Number)
], OrderPackageItemModel.prototype, "orderPackageId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderPackageItemModel.prototype, "sku", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderPackageItemModel.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], OrderPackageItemModel.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], OrderPackageItemModel.prototype, "unitPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_item_price', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], OrderPackageItemModel.prototype, "totalItemPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'image_url' }),
    __metadata("design:type", String)
], OrderPackageItemModel.prototype, "imageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'optimized_image_url', nullable: true }),
    __metadata("design:type", String)
], OrderPackageItemModel.prototype, "optimizedImageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'shipping_model' }),
    __metadata("design:type", String)
], OrderPackageItemModel.prototype, "shippingModel", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => order_package_model_1.OrderPackageModel, orderPackage => orderPackage.orderPackageItems),
    (0, typeorm_1.JoinColumn)({ name: 'order_package_id' }),
    __metadata("design:type", order_package_model_1.OrderPackageModel)
], OrderPackageItemModel.prototype, "orderPackage", void 0);
exports.OrderPackageItemModel = OrderPackageItemModel = __decorate([
    (0, typeorm_1.Entity)('order_package_items')
], OrderPackageItemModel);
//# sourceMappingURL=order-package-item.model.js.map