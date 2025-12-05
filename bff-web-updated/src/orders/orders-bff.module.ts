import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-store';

import { OrdersBffController } from './controllers/orders-bff.controller';
import { OrdersBffService } from './services/orders-bff.service';
import { OrdersMicroserviceClient } from './services/orders-microservice.client';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: async () => {
        const store = await redisStore({
          socket: {
            host: process.env.REDIS_HOST || 'localhost',
            port: Number(process.env.REDIS_PORT) || 6379,
          },
        });

        return {
          store: store as any, // 👈 força compatibilidade
          ttl: 300000, // 5 minutos
        };
      },
    }),
  ],
  controllers: [OrdersBffController],
  providers: [OrdersBffService, OrdersMicroserviceClient],
  exports: [OrdersBffService],
})
export class OrdersBffModule {}
