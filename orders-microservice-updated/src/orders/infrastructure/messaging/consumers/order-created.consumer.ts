// src/orders/infrastructure/messaging/consumers/order-created.consumer.ts
import { Injectable, OnModuleInit, Logger, Inject } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { ConfigService } from '@nestjs/config';
import { CreateNewOrderUseCase } from '../../../application/create-new-order/create-new-order.usecase';
import { OrderMapper } from '../mappers/order.mapper';

@Injectable()
export class OrderCreatedConsumer implements OnModuleInit {
  private readonly logger = new Logger(OrderCreatedConsumer.name);
  private consumer: Consumer;

  constructor(
    private readonly configService: ConfigService,
    private readonly createNewOrderUseCase: CreateNewOrderUseCase,
  ) {
    const kafka = new Kafka({
      clientId: 'orders-microservice',
      brokers:
        (this.configService.get<string>('KAFKA_BROKERS') ?? 'localhost:9092').split(','),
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

  private async run() {
    await this.consumer.run({
      eachMessage: async ({ message }) => {
        try {
          if (!message.value) return;
          const payload = JSON.parse(message.value.toString());
          this.logger.log(`Mensagem recebida: ${JSON.stringify(payload)}`);
          const input = OrderMapper.toCreateOrderInput(payload);
          await this.createNewOrderUseCase.execute(input);
          this.logger.log(`Pedido ${payload.OrderId} processado ✔️`);
        } catch (err) {
          const error = err as Error;
          this.logger.error(`Erro ao processar mensagem: ${error.message}`, error.stack);
        }
      },
    });
  }
}
