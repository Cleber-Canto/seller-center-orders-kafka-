import { CreateNewOrderInput } from './create-new-order.input';
export declare class CreateNewOrderUseCase {
    execute(input: CreateNewOrderInput): Promise<{
        success: boolean;
        orderId: string;
    }>;
}
