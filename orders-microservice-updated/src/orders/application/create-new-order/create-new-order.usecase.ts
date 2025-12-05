import { Injectable } from '@nestjs/common';
import { CreateNewOrderInput } from './create-new-order.input';

@Injectable()
export class CreateNewOrderUseCase {
  async execute(input: CreateNewOrderInput): Promise<{ success: boolean; orderId: string }> {
    // Aqui você implementa a lógica real do caso de uso
    // Exemplo stub:
    return { success: true, orderId: '123' };
  }
}
