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
exports.OrderModel = void 0;
const typeorm_1 = require("typeorm");
const shipping_address_model_1 = require("./shipping-address.model");
let OrderModel = class OrderModel {
};
exports.OrderModel = OrderModel;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], OrderModel.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderModel.prototype, "customerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => shipping_address_model_1.ShippingAddressModel, address => address.orders),
    (0, typeorm_1.JoinColumn)({ name: 'shipping_address_id' }),
    __metadata("design:type", shipping_address_model_1.ShippingAddressModel)
], OrderModel.prototype, "shippingAddress", void 0);
exports.OrderModel = OrderModel = __decorate([
    (0, typeorm_1.Entity)('orders')
], OrderModel);
//# sourceMappingURL=order.model.js.map