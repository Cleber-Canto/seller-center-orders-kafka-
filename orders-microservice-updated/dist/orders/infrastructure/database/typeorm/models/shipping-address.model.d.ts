import { OrderModel } from './order.model';
export declare class ShippingAddressModel {
    id: number;
    street: string;
    city: string;
    zip: string;
    orders: OrderModel[];
    number: string;
    zipCode: string;
    state: string;
}
