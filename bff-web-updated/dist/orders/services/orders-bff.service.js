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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersBffService = void 0;
const common_1 = require("@nestjs/common");
const orders_microservice_client_1 = require("./orders-microservice.client");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_2 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let OrdersBffService = class OrdersBffService {
    constructor(ordersClient, cacheManager) {
        this.ordersClient = ordersClient;
        this.cacheManager = cacheManager;
    }
    async getOrderProducts(orderId, sellerId, limit) {
        try {
            const cacheKey = `order:products:${orderId}:${limit || 5}`;
            const cachedProducts = await this.cacheManager.get(cacheKey);
            if (cachedProducts)
                return cachedProducts;
            const response = await (0, rxjs_1.firstValueFrom)(this.ordersClient.getOrderProducts(orderId, limit));
            const result = {
                products: response.products.map((product) => ({
                    productId: product.productId,
                    sku: product.sku,
                    title: product.title,
                    quantity: product.quantity,
                    unitPrice: product.unitPrice,
                    totalPrice: product.totalPrice,
                    imageUrl: product.imageUrl,
                    optimizedImageUrl: product.optimizedImageUrl || product.imageUrl,
                    shippingModel: product.shippingModel,
                })),
                totalCount: response.totalCount,
                remainingCount: response.remainingCount,
                hasMore: response.hasMore,
            };
            await this.cacheManager.set(cacheKey, result, 300000);
            return result;
        }
        catch (error) {
            if (error.code === 5) {
                throw new common_1.HttpException('Pedido não encontrado', common_1.HttpStatus.NOT_FOUND);
            }
            throw new common_1.HttpException('Erro ao obter produtos do pedido', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getOrdersStatusCount(sellerId) {
        try {
            const cacheKey = `orders:counters:${sellerId}`;
            const cachedCounters = await this.cacheManager.get(cacheKey);
            if (cachedCounters)
                return cachedCounters;
            const response = await (0, rxjs_1.firstValueFrom)(this.ordersClient.getOrdersStatusCount(sellerId));
            const result = {
                openOrders: response.openOrders,
                returnsOrders: response.returnsOrders,
                finishedOrders: response.finishedOrders,
                totalOrders: response.totalOrders,
            };
            await this.cacheManager.set(cacheKey, result, 60000);
            return result;
        }
        catch (error) {
            throw new common_1.HttpException('Erro ao obter contadores de pedidos', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getOrders(sellerId, status, page = 1, limit = 10) {
        try {
            const cacheKey = `orders:list:${sellerId}:${status || 'all'}:${page}:${limit}`;
            const cachedOrders = await this.cacheManager.get(cacheKey);
            if (cachedOrders)
                return cachedOrders;
            const response = await (0, rxjs_1.firstValueFrom)(this.ordersClient.getOrdersBySellerId(sellerId, status, page, limit));
            const result = {
                orders: response.orders,
                pagination: {
                    page: response.pagination.page,
                    limit: response.pagination.limit,
                    totalItems: response.pagination.totalItems,
                    totalPages: response.pagination.totalPages,
                },
            };
            await this.cacheManager.set(cacheKey, result, 120000);
            return result;
        }
        catch (error) {
            throw new common_1.HttpException('Erro ao obter lista de pedidos', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.OrdersBffService = OrdersBffService;
exports.OrdersBffService = OrdersBffService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_2.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [orders_microservice_client_1.OrdersMicroserviceClient, Object])
], OrdersBffService);
//# sourceMappingURL=orders-bff.service.js.map