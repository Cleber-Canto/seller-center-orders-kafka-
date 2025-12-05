export declare class OrdersUseCaseMediator {
    getOrderProducts(orderId: string, limit: number): Promise<any[]>;
    getOrdersStatusCount(sellerId: number): Promise<{}>;
    getOrderById(orderId: string): Promise<{}>;
    getOrdersBySellerId(sellerId: number, status: string, page: number, limit: number): Promise<any[]>;
}
