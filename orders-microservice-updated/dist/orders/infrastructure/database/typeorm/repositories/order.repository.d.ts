import { Repository } from 'typeorm';
import { IOrderRepository } from '../../../../domain/ports/order.repository.interface';
import { OrderEntity } from '../../../../domain/entities/order.entity';
import { OrderModel } from '../models/order.model';
export declare class OrderRepository implements IOrderRepository {
    private readonly repo;
    constructor(repo: Repository<OrderModel>);
    save(order: OrderEntity): Promise<OrderEntity>;
    findById(id: number): Promise<OrderEntity | null>;
}
