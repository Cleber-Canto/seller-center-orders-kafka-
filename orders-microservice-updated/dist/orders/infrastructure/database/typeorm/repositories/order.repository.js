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
exports.OrderRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_typeorm_mapper_1 = require("../../../messaging/mappers/order-typeorm.mapper");
const order_model_1 = require("../models/order.model");
let OrderRepository = class OrderRepository {
    constructor(repo) {
        this.repo = repo;
    }
    async save(order) {
        const model = order_typeorm_mapper_1.OrderTypeOrmMapper.toPersistence(order);
        const saved = await this.repo.save(model);
        return order_typeorm_mapper_1.OrderTypeOrmMapper.toDomain(saved);
    }
    async findById(id) {
        const found = await this.repo.findOne({ where: { id }, relations: ['orderPackages', 'customer', 'seller', 'shippingAddress'] });
        return found ? order_typeorm_mapper_1.OrderTypeOrmMapper.toDomain(found) : null;
    }
};
exports.OrderRepository = OrderRepository;
exports.OrderRepository = OrderRepository = __decorate([
    __param(0, (0, typeorm_1.InjectRepository)(order_model_1.OrderModel)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrderRepository);
//# sourceMappingURL=order.repository.js.map