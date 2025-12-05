import { OrderModel } from './order.model';
export declare class SellerModel {
    sellerId: string | undefined;
    sellerName: string | undefined;
    cpfCnpj: string | undefined;
    orders: OrderModel[] | undefined;
}
