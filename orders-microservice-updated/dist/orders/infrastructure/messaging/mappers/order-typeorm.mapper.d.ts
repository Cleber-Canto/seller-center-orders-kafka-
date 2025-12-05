import { OrderEntity } from '../../../domain/entities/order.entity';
import { OrderModel } from '../../database/typeorm/models/order.model';
export declare class OrderTypeOrmMapper {
    static toDomain(model: OrderModel): OrderEntity;
    static toPersistence(order: OrderEntity): OrderModel;
}
