import { Controller, Get, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../orders/auth/guards/jwt-auth.guard';
import { OrdersBffService } from '../services/orders-bff.service';
import { Request as ExpressRequest } from 'express';

@ApiTags('orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersBffController {
  constructor(private readonly ordersService: OrdersBffService) {}

  @Get(':id/products')
  @ApiOperation({ summary: 'Obter produtos de um pedido', description: 'Retorna os produtos de um pedido específico com paginação' })
  @ApiParam({ name: 'id', description: 'ID do pedido' })
  @ApiQuery({ name: 'limit', description: 'Limite de produtos a serem retornados', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Produtos do pedido retornados com sucesso' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado' })
  async getOrderProducts(
    @Request() req: ExpressRequest,
    @Param('id') id: string,
    @Query('limit') limit?: number,
  ) {
    const sellerId = (req as any).user?.sellerId;
    return this.ordersService.getOrderProducts(id, sellerId, limit);
  }

  @Get('status/count')
  @ApiOperation({ summary: 'Obter contadores de pedidos por status', description: 'Retorna o número de pedidos por status para o vendedor autenticado' })
  @ApiResponse({ status: 200, description: 'Contadores retornados com sucesso' })
  async getOrdersStatusCount(@Request() req: ExpressRequest) {
    const sellerId = (req as any).user?.sellerId;
    return this.ordersService.getOrdersStatusCount(sellerId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar pedidos', description: 'Retorna a lista de pedidos do vendedor autenticado' })
  @ApiQuery({ name: 'status', description: 'Filtrar por status', required: false })
  @ApiQuery({ name: 'page', description: 'Número da página', required: false, type: Number })
  @ApiQuery({ name: 'limit', description: 'Itens por página', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Lista de pedidos retornada com sucesso' })
  async getOrders(
    @Request() req: ExpressRequest,
    @Query('status') status?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    const sellerId = (req as any).user?.sellerId;
    return this.ordersService.getOrders(sellerId, status, page, limit);
  }
}
