import { OrderEntity } from '../entities/order.entity';
export interface IOrderRepository {
    save(order: OrderEntity): Promise<OrderEntity>;
    findById(id: number): Promise<OrderEntity | null>;
}
