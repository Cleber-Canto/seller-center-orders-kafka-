// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MessagingModule } from './orders/infrastructure/messaging/messaging.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // ordem: primeiro UseCases (indireto), depois Messaging/Orders
    OrdersModule,
    MessagingModule,
  ],
})
export class AppModule {}
