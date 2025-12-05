// src/orders/orders.module.ts
import { Module } from '@nestjs/common';
import { OrdersGrpcController } from './presentation/grpc/orders.grpc.controller';
import { OrdersUseCaseMediator } from './interface-adapters/mediators/orders-usecase.mediator';
import { UseCasesModule } from './application/use-cases/usecases.module';
import { MessagingModule } from './infrastructure/messaging/messaging.module';

@Module({
  imports: [
    UseCasesModule,      // fornece CreateNewOrderUseCase
    MessagingModule,     // se MessagingModule depende de infra (Kafka client), importe aqui — veremos abaixo
  ],
  controllers: [
    OrdersGrpcController,
  ],
  providers: [
    OrdersUseCaseMediator,
  ],
  exports: [
    OrdersUseCaseMediator,
  ],
})
export class OrdersModule {}
