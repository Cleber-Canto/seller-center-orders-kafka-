import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client, ClientGrpc } from '@nestjs/microservices';
import { Transport } from '@nestjs/microservices';
import { join, resolve } from 'path'; // 'resolve' adicionado para caminhos absolutos
import { Observable } from 'rxjs';

/**
 * Interface para o serviço gRPC de pedidos.
 */
interface OrdersService {
  getOrderProducts(data: { orderId: string; limit: number }): Observable<any>;
  getOrdersStatusCount(data: { sellerId: number }): Observable<any>;
  getOrderById(data: { orderId: string }): Observable<any>;
  getOrdersBySellerId(data: { sellerId: number; status: string; page: number; limit: number }): Observable<any>;
}

/**
 * Cliente para comunicação com o microsserviço de pedidos via gRPC.
 */
@Injectable()
export class OrdersMicroserviceClient implements OnModuleInit {
  @Client({
    transport: Transport.GRPC,
    options: {
      package: ['orders'],
      protoPath: [
        // AJUSTE CRÍTICO: Usando resolve() para apontar para o .proto no orders-microservice.
        // O caminho sobe 4 níveis (services -> orders -> src -> bff-web-updated)
        // para a raiz do monorepo (fcx-messaging) e então desce para o microserviço.
        resolve(
          __dirname,
          '../../../../', 
          'orders-microservice-updated/src/orders/presentation/grpc/protos/orders.proto'
        ),
      ],
      url: process.env.ORDERS_GRPC_URL || 'localhost:50051',
      loader: {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
      },
      maxReceiveMessageLength: 1024 * 1024 * 10, // 10MB
      maxSendMessageLength: 1024 * 1024 * 10, // 10MB
    },
  })
  private client!: ClientGrpc;

  private ordersService!: OrdersService;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    this.ordersService = this.client.getService<OrdersService>('OrdersService');
  }

  getOrderProducts(orderId: string, limit: number = 5) {
    return this.ordersService.getOrderProducts({ orderId, limit });
  }

  getOrdersStatusCount(sellerId: number) {
    return this.ordersService.getOrdersStatusCount({ sellerId });
  }

  getOrderById(orderId: string) {
    return this.ordersService.getOrderById({ orderId });
  }

  getOrdersBySellerId(
    sellerId: number,
    status?: string,
    page: number = 1,
    limit: number = 10,
  ) {
    return this.ordersService.getOrdersBySellerId({
      sellerId,
      status: status ?? '',   // 👈 garante string
      page,
      limit,
    });
  }
}