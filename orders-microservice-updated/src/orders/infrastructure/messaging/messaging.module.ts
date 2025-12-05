// src/orders/infrastructure/messaging/messaging.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { OrderCreatedConsumer } from './consumers/order-created.consumer';
import { UseCasesModule } from '../../application/use-cases/usecases.module';

@Module({
  imports: [
    ConfigModule,       // já carregado globalmente no app, mas não faz mal
    UseCasesModule,     // aqui fica CreateNewOrderUseCase (evita ciclo)
    ClientsModule.registerAsync([
      {
        name: 'KAFKA_CLIENT',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => {
          const brokers = configService.get<string>('KAFKA_BROKERS') || 'localhost:9092';
          return {
            transport: Transport.KAFKA,
            options: {
              client: {
                clientId: configService.get<string>('KAFKA_CLIENT_ID') || 'orders-microservice',
                brokers: brokers.split(','),
              },
              consumer: {
                groupId: configService.get<string>('KAFKA_GROUP_ID') || 'orders-consumer-group',
              },
            },
          };
        },
      },
    ]),
  ],
  providers: [
    OrderCreatedConsumer,
  ],
  exports: [
    ClientsModule,
  ],
})
export class MessagingModule {}
