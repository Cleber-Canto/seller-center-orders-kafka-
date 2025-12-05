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
exports.OrdersBffController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../orders/auth/guards/jwt-auth.guard");
const orders_bff_service_1 = require("../services/orders-bff.service");
let OrdersBffController = class OrdersBffController {
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async getOrderProducts(req, id, limit) {
        var _a;
        const sellerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.sellerId;
        return this.ordersService.getOrderProducts(id, sellerId, limit);
    }
    async getOrdersStatusCount(req) {
        var _a;
        const sellerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.sellerId;
        return this.ordersService.getOrdersStatusCount(sellerId);
    }
    async getOrders(req, status, page, limit) {
        var _a;
        const sellerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.sellerId;
        return this.ordersService.getOrders(sellerId, status, page, limit);
    }
};
exports.OrdersBffController = OrdersBffController;
__decorate([
    (0, common_1.Get)(':id/products'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter produtos de um pedido', description: 'Retorna os produtos de um pedido específico com paginação' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do pedido' }),
    (0, swagger_1.ApiQuery)({ name: 'limit', description: 'Limite de produtos a serem retornados', required: false, type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Produtos do pedido retornados com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Pedido não encontrado' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Number]),
    __metadata("design:returntype", Promise)
], OrdersBffController.prototype, "getOrderProducts", null);
__decorate([
    (0, common_1.Get)('status/count'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter contadores de pedidos por status', description: 'Retorna o número de pedidos por status para o vendedor autenticado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Contadores retornados com sucesso' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersBffController.prototype, "getOrdersStatusCount", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar pedidos', description: 'Retorna a lista de pedidos do vendedor autenticado' }),
    (0, swagger_1.ApiQuery)({ name: 'status', description: 'Filtrar por status', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'page', description: 'Número da página', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'limit', description: 'Itens por página', required: false, type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de pedidos retornada com sucesso' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Number, Number]),
    __metadata("design:returntype", Promise)
], OrdersBffController.prototype, "getOrders", null);
exports.OrdersBffController = OrdersBffController = __decorate([
    (0, swagger_1.ApiTags)('orders'),
    (0, common_1.Controller)('orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [orders_bff_service_1.OrdersBffService])
], OrdersBffController);
//# sourceMappingURL=orders-bff.controller.js.map