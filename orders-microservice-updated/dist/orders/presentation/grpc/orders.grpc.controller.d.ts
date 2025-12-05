import { OrdersUseCaseMediator } from '@/orders/interface-adapters/mediators/orders-usecase.mediator';
export declare class OrdersGrpcController {
    private readonly mediator;
    constructor(mediator: OrdersUseCaseMediator);
    getOrderProducts(data: {
        orderId: string;
        limit: number;
    }): Promise<any[]>;
    getOrdersStatusCount(data: {
        sellerId: number;
    }): Promise<{}>;
    getOrderById(data: {
        orderId: string;
    }): Promise<{}>;
    getOrdersBySellerId(data: {
        sellerId: number;
        status: string;
        page: number;
        limit: number;
    }): Promise<any[]>;
}
