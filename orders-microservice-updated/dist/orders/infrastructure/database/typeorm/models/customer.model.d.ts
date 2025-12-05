import { OrderModel } from './order.model';
export declare class CustomerModel {
    customerId: string;
    name: string;
    cpf: string;
    rating: number;
    orders: OrderModel[];
}
