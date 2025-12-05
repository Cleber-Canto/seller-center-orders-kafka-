import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IOrderRepository } from '../../../../domain/ports/order.repository.interface';
import { OrderEntity } from '../../../../domain/entities/order.entity'; // ✅ nome correto
import { OrderTypeOrmMapper } from '../../../messaging/mappers/order-typeorm.mapper';
import { OrderModel } from '../models/order.model';

export class OrderRepository implements IOrderRepository {
  constructor(
    @InjectRepository(OrderModel)
    private readonly repo: Repository<OrderModel>,
  ) {}

  async save(order: OrderEntity): Promise<OrderEntity> {
    const model = OrderTypeOrmMapper.toPersistence(order);
    const saved = await this.repo.save(model);
    return OrderTypeOrmMapper.toDomain(saved);
  }

  async findById(id: number): Promise<OrderEntity | null> {
    const found = await this.repo.findOne({ where: { id }, relations: ['orderPackages', 'customer', 'seller', 'shippingAddress'] });
    return found ? OrderTypeOrmMapper.toDomain(found) : null;
  }
}
