import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { OrdersMicroserviceClient } from './orders-microservice.client';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrdersBffService {
  constructor(
    private readonly ordersClient: OrdersMicroserviceClient,
    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {}

  async getOrderProducts(orderId: string, sellerId: number, limit?: number) {
    try {
      const cacheKey = `order:products:${orderId}:${limit || 5}`;
      const cachedProducts = await this.cacheManager.get(cacheKey);
      if (cachedProducts) return cachedProducts;

      const response = await firstValueFrom(
        this.ordersClient.getOrderProducts(orderId, limit),
      );

      const result = {
        products: response.products.map((product: any) => ({
          productId: product.productId,
          sku: product.sku,
          title: product.title,
          quantity: product.quantity,
          unitPrice: product.unitPrice,
          totalPrice: product.totalPrice,
          imageUrl: product.imageUrl,
          optimizedImageUrl: product.optimizedImageUrl || product.imageUrl,
          shippingModel: product.shippingModel,
        })),
        totalCount: response.totalCount,
        remainingCount: response.remainingCount,
        hasMore: response.hasMore,
      };

      await this.cacheManager.set(cacheKey, result, 300000);
      return result;
    } catch (error: any) {
      if (error.code === 5) {
        throw new HttpException('Pedido não encontrado', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Erro ao obter produtos do pedido',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getOrdersStatusCount(sellerId: number) {
    try {
      const cacheKey = `orders:counters:${sellerId}`;
      const cachedCounters = await this.cacheManager.get(cacheKey);
      if (cachedCounters) return cachedCounters;

      const response = await firstValueFrom(
        this.ordersClient.getOrdersStatusCount(sellerId),
      );

      const result = {
        openOrders: response.openOrders,
        returnsOrders: response.returnsOrders,
        finishedOrders: response.finishedOrders,
        totalOrders: response.totalOrders,
      };

      await this.cacheManager.set(cacheKey, result, 60000);
      return result;
    } catch (error: any) {
      throw new HttpException(
        'Erro ao obter contadores de pedidos',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getOrders(
    sellerId: number,
    status?: string,
    page: number = 1,
    limit: number = 10,
  ) {
    try {
      const cacheKey = `orders:list:${sellerId}:${status || 'all'}:${page}:${limit}`;
      const cachedOrders = await this.cacheManager.get(cacheKey);
      if (cachedOrders) return cachedOrders;

      const response = await firstValueFrom(
        this.ordersClient.getOrdersBySellerId(sellerId, status, page, limit),
      );

      const result = {
        orders: response.orders,
        pagination: {
          page: response.pagination.page,
          limit: response.pagination.limit,
          totalItems: response.pagination.totalItems,
          totalPages: response.pagination.totalPages,
        },
      };

      await this.cacheManager.set(cacheKey, result, 120000);
      return result;
    } catch (error: any) {
      throw new HttpException(
        'Erro ao obter lista de pedidos',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
