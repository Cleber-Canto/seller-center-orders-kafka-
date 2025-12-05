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
exports.OrdersMicroserviceClient = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const microservices_1 = require("@nestjs/microservices");
const microservices_2 = require("@nestjs/microservices");
const path_1 = require("path");
/**
 * Cliente para comunicação com o microsserviço de pedidos via gRPC.
 */
let OrdersMicroserviceClient = class OrdersMicroserviceClient {
    constructor(configService) {
        this.configService = configService;
    }
    onModuleInit() {
        this.ordersService = this.client.getService('OrdersService');
    }
    getOrderProducts(orderId, limit = 5) {
        return this.ordersService.getOrderProducts({ orderId, limit });
    }
    getOrdersStatusCount(sellerId) {
        return this.ordersService.getOrdersStatusCount({ sellerId });
    }
    getOrderById(orderId) {
        return this.ordersService.getOrderById({ orderId });
    }
    getOrdersBySellerId(sellerId, status, page = 1, limit = 10) {
        return this.ordersService.getOrdersBySellerId({
            sellerId,
            status: status !== null && status !== void 0 ? status : '', // 👈 garante string
            page,
            limit,
        });
    }
};
exports.OrdersMicroserviceClient = OrdersMicroserviceClient;
__decorate([
    (0, microservices_1.Client)({
        transport: microservices_2.Transport.GRPC,
        options: {
            package: ['orders'],
            protoPath: [
                (0, path_1.join)(__dirname, '../protos/orders.proto'),
            ],
            url: process.env.ORDERS_GRPC_URL || 'localhost:50051',
            loader: {
                keepCase: true,
                longs: String,
                enums: String,
                defaults: true,
                oneofs: true,
            },
            maxReceiveMessageLength: 1024 * 1024 * 10, // 10MB
            maxSendMessageLength: 1024 * 1024 * 10, // 10MB
        },
    }),
    __metadata("design:type", Object)
], OrdersMicroserviceClient.prototype, "client", void 0);
exports.OrdersMicroserviceClient = OrdersMicroserviceClient = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], OrdersMicroserviceClient);
//# sourceMappingURL=orders-microservice.client.js.map