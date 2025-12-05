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
var OrderCreatedConsumer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderCreatedConsumer = void 0;
const common_1 = require("@nestjs/common");
const kafkajs_1 = require("kafkajs");
const config_1 = require("@nestjs/config");
const create_new_order_usecase_1 = require("../../../application/create-new-order/create-new-order.usecase");
const order_mapper_1 = require("../mappers/order.mapper");
let OrderCreatedConsumer = OrderCreatedConsumer_1 = class OrderCreatedConsumer {
    constructor(configService, createNewOrderUseCase) {
        this.configService = configService;
        this.createNewOrderUseCase = createNewOrderUseCase;
        this.logger = new common_1.Logger(OrderCreatedConsumer_1.name);
        const kafka = new kafkajs_1.Kafka({
            clientId: 'orders-microservice',
            brokers: (this.configService.get('KAFKA_BROKERS') ?? 'localhost:9092').split(','),
        });
        this.consumer = kafka.consumer({ groupId: 'orders-consumer-group' });
    }
    async onModuleInit() {
        await this.consumer.connect();
        this.logger.log('Kafka conectado ✔️');
        await this.consumer.subscribe({
            topic: 'orders.created',
            fromBeginning: false,
        });
        this.run();
    }
    async run() {
        await this.consumer.run({
            eachMessage: async ({ message }) => {
                try {
                    if (!message.value)
                        return;
                    const payload = JSON.parse(message.value.toString());
                    this.logger.log(`Mensagem recebida: ${JSON.stringify(payload)}`);
                    const input = order_mapper_1.OrderMapper.toCreateOrderInput(payload);
                    await this.createNewOrderUseCase.execute(input);
                    this.logger.log(`Pedido ${payload.OrderId} processado ✔️`);
                }
                catch (err) {
                    const error = err;
                    this.logger.error(`Erro ao processar mensagem: ${error.message}`, error.stack);
                }
            },
        });
    }
};
exports.OrderCreatedConsumer = OrderCreatedConsumer;
exports.OrderCreatedConsumer = OrderCreatedConsumer = OrderCreatedConsumer_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        create_new_order_usecase_1.CreateNewOrderUseCase])
], OrderCreatedConsumer);
//# sourceMappingURL=order-created.consumer.js.map