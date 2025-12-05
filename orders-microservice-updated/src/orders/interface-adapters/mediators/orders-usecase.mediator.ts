export class OrdersUseCaseMediator {
  async getOrderProducts(orderId: string, limit: number) {
    return []; // stub: lista de produtos
  }

  async getOrdersStatusCount(sellerId: number) {
    return {}; // stub: contadores por status
  }

  async getOrderById(orderId: string) {
    return {}; // stub: pedido
  }

  async getOrdersBySellerId(sellerId: number, status: string, page: number, limit: number) {
    return []; // stub: lista de pedidos
  }
}
