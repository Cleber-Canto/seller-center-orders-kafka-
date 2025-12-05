import { ShippingAddressModel } from './shipping-address.model';
export declare class OrderModel {
    id: number;
    customerId: string;
    shippingAddress: ShippingAddressModel;
    seller: any;
    customer: any;
    orderPackages: any;
}
