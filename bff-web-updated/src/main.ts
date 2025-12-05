import { NestFactory } from '@nestjs/core';
import { OrdersBffModule } from './orders/orders-bff.module';

async function bootstrap() {
  const app = await NestFactory.create(OrdersBffModule);
  await app.listen(process.env.APP_PORT || 4000);
  console.log(`🚀 BFF Web rodando na porta ${process.env.APP_PORT || 4000}`);
}
bootstrap();
