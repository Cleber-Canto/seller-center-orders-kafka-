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
exports.OrderPackageModel = void 0;
const typeorm_1 = require("typeorm");
const order_model_1 = require("./order.model");
const order_package_item_model_1 = require("./order-package-item.model");
let OrderPackageModel = class OrderPackageModel {
};
exports.OrderPackageModel = OrderPackageModel;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'order_package_id' }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "orderPackageId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderPackageModel.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'order_datetime', type: 'timestamp' }),
    __metadata("design:type", Date)
], OrderPackageModel.prototype, "orderDatetime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'delivery_deadline', type: 'date' }),
    __metadata("design:type", Date)
], OrderPackageModel.prototype, "deliveryDeadline", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'new_delivery_deadline', type: 'date', nullable: true }),
    __metadata("design:type", Date)
], OrderPackageModel.prototype, "newDeliveryDeadline", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "discount", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderPackageModel.prototype, "carrier", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'shipping_type' }),
    __metadata("design:type", String)
], OrderPackageModel.prototype, "shippingType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'shipping_cost', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "shippingCost", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "commission", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_price', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "totalPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'customer_id' }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "customerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'shipping_address_id' }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "shippingAddressId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'seller_id' }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "sellerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'order_id' }),
    __metadata("design:type", Number)
], OrderPackageModel.prototype, "orderId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => order_model_1.OrderModel, order => order.orderPackages),
    (0, typeorm_1.JoinColumn)({ name: 'order_id' }),
    __metadata("design:type", order_model_1.OrderModel)
], OrderPackageModel.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_package_item_model_1.OrderPackageItemModel, item => item.orderPackage, { cascade: true }),
    __metadata("design:type", Array)
], OrderPackageModel.prototype, "orderPackageItems", void 0);
exports.OrderPackageModel = OrderPackageModel = __decorate([
    (0, typeorm_1.Entity)('order_packages')
], OrderPackageModel);
//# sourceMappingURL=order-package.model.js.map