"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersBffModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cache_manager_1 = require("@nestjs/cache-manager");
const cache_manager_redis_store_1 = require("cache-manager-redis-store");
const orders_bff_controller_1 = require("./controllers/orders-bff.controller");
const orders_bff_service_1 = require("./services/orders-bff.service");
const orders_microservice_client_1 = require("./services/orders-microservice.client");
let OrdersBffModule = class OrdersBffModule {
};
exports.OrdersBffModule = OrdersBffModule;
exports.OrdersBffModule = OrdersBffModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            cache_manager_1.CacheModule.registerAsync({
                isGlobal: true,
                useFactory: async () => {
                    const store = await (0, cache_manager_redis_store_1.redisStore)({
                        socket: {
                            host: process.env.REDIS_HOST || 'localhost',
                            port: Number(process.env.REDIS_PORT) || 6379,
                        },
                    });
                    return {
                        store: store, // 👈 força compatibilidade
                        ttl: 300000, // 5 minutos
                    };
                },
            }),
        ],
        controllers: [orders_bff_controller_1.OrdersBffController],
        providers: [orders_bff_service_1.OrdersBffService, orders_microservice_client_1.OrdersMicroserviceClient],
        exports: [orders_bff_service_1.OrdersBffService],
    })
], OrdersBffModule);
//# sourceMappingURL=orders-bff.module.js.map