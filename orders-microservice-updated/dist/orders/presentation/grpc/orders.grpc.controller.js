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
exports.OrdersGrpcController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const orders_usecase_mediator_1 = require("../../interface-adapters/mediators/orders-usecase.mediator");
let OrdersGrpcController = class OrdersGrpcController {
    constructor(mediator) {
        this.mediator = mediator;
    }
    async getOrderProducts(data) {
        return this.mediator.getOrderProducts(data.orderId, data.limit);
    }
    async getOrdersStatusCount(data) {
        return this.mediator.getOrdersStatusCount(data.sellerId);
    }
    async getOrderById(data) {
        return this.mediator.getOrderById(data.orderId);
    }
    async getOrdersBySellerId(data) {
        return this.mediator.getOrdersBySellerId(data.sellerId, data.status, data.page, data.limit);
    }
};
exports.OrdersGrpcController = OrdersGrpcController;
__decorate([
    (0, microservices_1.GrpcMethod)('OrdersService', 'GetOrderProducts'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersGrpcController.prototype, "getOrderProducts", null);
__decorate([
    (0, microservices_1.GrpcMethod)('OrdersService', 'GetOrdersStatusCount'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersGrpcController.prototype, "getOrdersStatusCount", null);
__decorate([
    (0, microservices_1.GrpcMethod)('OrdersService', 'GetOrderById'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersGrpcController.prototype, "getOrderById", null);
__decorate([
    (0, microservices_1.GrpcMethod)('OrdersService', 'GetOrdersBySellerId'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersGrpcController.prototype, "getOrdersBySellerId", null);
exports.OrdersGrpcController = OrdersGrpcController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [orders_usecase_mediator_1.OrdersUseCaseMediator])
], OrdersGrpcController);
//# sourceMappingURL=orders.grpc.controller.js.map