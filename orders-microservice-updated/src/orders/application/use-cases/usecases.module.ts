import { Module } from '@nestjs/common';
import { CreateNewOrderUseCase } from '../create-new-order/create-new-order.usecase';

@Module({
  providers: [
    CreateNewOrderUseCase,
    // se tiver outros use-cases, liste aqui
  ],
  exports: [
    CreateNewOrderUseCase,
  ],
})
export class UseCasesModule {}
