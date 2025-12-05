import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { OrdersUseCaseMediator } from '@/orders/interface-adapters/mediators/orders-usecase.mediator';

@Controller()
export class OrdersGrpcController {
  // Injeção de dependência do mediador
  constructor(private readonly mediator: OrdersUseCaseMediator) {}

  @GrpcMethod('OrdersService', 'GetOrderProducts')
  async getOrderProducts(data: { orderId: string; limit: number }) {
    // Chamada ao mediador para execução do caso de uso
    return this.mediator.getOrderProducts(data.orderId, data.limit);
  }

  @GrpcMethod('OrdersService', 'GetOrdersStatusCount')
  async getOrdersStatusCount(data: { sellerId: number }) {
    return this.mediator.getOrdersStatusCount(data.sellerId);
  }

  @GrpcMethod('OrdersService', 'GetOrderById')
  async getOrderById(data: { orderId: string }) {
    return this.mediator.getOrderById(data.orderId);
  }

  @GrpcMethod('OrdersService', 'GetOrdersBySellerId')
  async getOrdersBySellerId(data: { sellerId: number; status: string; page: number; limit: number }) {
    return this.mediator.getOrdersBySellerId(
      data.sellerId,
      data.status,
      data.page,
      data.limit
    );
  }
}