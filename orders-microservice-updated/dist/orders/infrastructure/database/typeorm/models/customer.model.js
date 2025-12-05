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
exports.CustomerModel = void 0;
const typeorm_1 = require("typeorm");
const order_model_1 = require("./order.model");
let CustomerModel = class CustomerModel {
};
exports.CustomerModel = CustomerModel;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'customer_id' }),
    __metadata("design:type", String)
], CustomerModel.prototype, "customerId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CustomerModel.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CustomerModel.prototype, "cpf", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, type: 'float' }),
    __metadata("design:type", Number)
], CustomerModel.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_model_1.OrderModel, order => order.customer),
    __metadata("design:type", Array)
], CustomerModel.prototype, "orders", void 0);
exports.CustomerModel = CustomerModel = __decorate([
    (0, typeorm_1.Entity)('customers')
], CustomerModel);
//# sourceMappingURL=customer.model.js.map