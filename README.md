# FCx Seller Center - Arquitetura de Mensageria

Este projeto implementa uma arquitetura de mensageria para o FCx Seller Center, seguindo o fluxo: origem → fila → microsserviço → BFF → frontend.

## Arquitetura

![Arquitetura](architecture-diagram.png)

### Fluxo de Dados

1. **Origem (E-commerce)**
   - Sistema externo gera pedidos
   - Pedidos podem conter produtos FCx e/ou de outros sellers

2. **Fila de Mensagens (Kafka)**
   - Armazena mensagens no formato JSON definido
   - Garante entrega confiável e desacoplamento

3. **Microsserviço de Pedidos**
   - **Consumidor da Fila**: Processa mensagens da fila
   - **Use Cases**: Implementa lógica de negócio 
   - **Repositórios**: Acessa e persiste dados
   - **Banco de Dados**: PostgreSQL com CQRS (read/write)
   - **gRPC Server**: Expõe serviços via gRPC

4. **BFF (Backend for Frontend)**
   - **gRPC Client**: Comunica com o microsserviço
   - **Cache Redis**: Armazena dados frequentemente acessados
   - **REST API**: Expõe endpoints para o frontend

5. **Frontend**
   - Interface do Seller 
   - Consome APIs do BFF
   - Implementa componentes visuais (abas, cards de pedidos)

## Histórias Implementadas

### SEL-4: Abas de Navegação com Contadores Dinâmicos

Permite ao seller navegar entre as abas "Pedidos Abertos", "Devoluções" e "Finalizados", visualizando o total de pedidos em cada situação.

**Endpoints**:
- `GET /orders/status/count` - Retorna o número de pedidos por status para o vendedor autenticado.

**Resposta**:
```json
{
  "openOrders": 24,
  "returnsOrders": 3,
  "finishedOrders": 1234,
  "totalOrders": 1261
}
```

### SEL-13: Seção de Produto no Card de Pedido

Permite que o Seller visualize rapidamente os produtos de cada pedido, com detalhes essenciais e opção de expandir para múltiplos itens.

**Endpoints**:
- `GET /orders/:id/products?limit=5` - Retorna os produtos de um pedido específico com paginação.

**Resposta**:
```json
{
  "products": [
    {
      "productId": 1,
      "sku": "PROD-001",
      "title": "Camiseta Algodão",
      "quantity": 2,
      "unitPrice": 50.0,
      "totalPrice": 100.0,
      "imageUrl": "https://cdn.exemplo.com/produto1.png",
      "optimizedImageUrl": "https://cdn.exemplo.com/produto1-small.png",
      "shippingModel": "Rápido"
    }
  ],
  "totalCount": 3,
  "remainingCount": 2,
  "hasMore": true
}
```

## Modelo de Dados

O modelo de dados foi atualizado para seguir o padrão JSON fornecido:

```json
{
  "OrderId": 1,
  "Customer": {
    "CustomerId": "CUST-001",
    "Name": "João Silva",
    "Cpf": "123.456.789-00",
    "Rating": null
  },
  "ShippingAddress": {
    "ShippingAddressId": "ADDR-001",
    "Street": "Rua das Flores",
    "Number": "123",
    "ZipCode": "12345-678",
    "City": "São Paulo",
    "State": "SP"
  },
  "OrderPackage": [
    {
      "OrderPackageId": 1,
      "Status": "Pendente",
      "OrderDatetime": "2025-09-23T10:30:00Z",
      "DeliveryDeadline": "2025-09-30",
      "NewDeliveryDeadline": null,
      "Discount": 0.0,
      "Carrier": "Correios",
      "ShippingType": "Sedex",
      "ShippingCost": 20.5,
      "Commission": 5.0,
      "TotalPrice": 200.0,
      "CustomerId": 1,
      "ShippingAddressId": 1,
      "SellerId": 1,
      "OrderId": 1,
      "OrderPackageItem": [
        {
          "ProductId": 1,
          "Sku": "PROD-001",
          "Title": "Camiseta Algodão",
          "Quantity": 2,
          "UnitPrice": 50.0,
          "TotalItemPrice": 100.0,
          "ImageUrl": "https://cdn.exemplo.com/produto1.png",
          "OptimizedImageUrl": "https://cdn.exemplo.com/produto1-small.png",
          "ShippingModel": "Rápido"
        }
      ]
    }
  ],
  "Seller": {
    "SellerId": "SELL-001",
    "SellerName": "Loja Teste",
    "CpfCnpj": "12.345.678/0001-99"
  }
}
```

## Componentes Implementados

### 1. Consumidor de Fila

O consumidor de fila é responsável por processar mensagens da fila Kafka e criar pedidos no sistema.

```typescript
@Injectable()
export class OrderCreatedConsumer implements OnModuleInit {
  // ...
  private async consumeOrderCreatedEvents() {
    this.client
      .subscribe({ topic: 'orders.created' })
      .subscribe(async (message) => {
        try {
          // Mapeia o JSON da mensagem para o formato de entrada do caso de uso
          const orderData = message.value;
          const createOrderInput = OrderMapper.toCreateOrderInput(orderData);
          
          // Executa o caso de uso para criar o pedido
          await this.createNewOrderUseCase.execute(createOrderInput);
        } catch (error) {
          // Em caso de erro, a mensagem não é confirmada e volta para a fila
        }
      });
  }
}
```

### 2. Serviço gRPC

O serviço gRPC expõe funcionalidades do microsserviço para o BFF.

```typescript
@Controller()
export class OrdersGrpcController {
  // ...
  @GrpcMethod('OrdersService', 'GetOrderProducts')
  async getOrderProducts(data: { orderId: string; limit: number }) {
    return this.mediator.getOrderProducts(data.orderId, data.limit);
  }

  @GrpcMethod('OrdersService', 'GetOrdersStatusCount')
  async getOrdersStatusCount(data: { sellerId: number }) {
    return this.mediator.getOrdersStatusCount(data.sellerId);
  }
}
```

### 3. Cliente BFF

O cliente BFF se comunica com o microsserviço via gRPC e expõe endpoints REST para o frontend.

```typescript
@Injectable()
export class OrdersBffService {
  // ...
  async getOrderProducts(orderId: string, sellerId: number, limit?: number) {
    try {
      // Verificar cache primeiro
      const cacheKey = `order:products:${orderId}:${limit || 5}`;
      const cachedProducts = await this.cacheManager.get(cacheKey);
      
      if (cachedProducts) {
        return cachedProducts;
      }

      // Se não estiver em cache, buscar via gRPC
      const response = await firstValueFrom(
        this.ordersClient.getOrderProducts(orderId, limit),
      );

      // Armazenar em cache por 5 minutos
      await this.cacheManager.set(cacheKey, result, 300000);
      
      return result;
    } catch (error) {
      // Tratamento de erros
    }
  }
}
```

## Otimizações de Performance

Para garantir que os requisitos de performance sejam atendidos (≤500ms para -13 e ≤1s para -4), foram implementadas as seguintes otimizações:

1. **Cache com Redis**:
   - Cache de produtos por pedido (5 minutos)
   - Cache de contadores de pedidos (1 minuto)

2. **Comunicação gRPC**:
   - Protocolo binário mais eficiente que HTTP/JSON
   - Streaming bidirecional

3. **CQRS (Command Query Responsibility Segregation)**:
   - Bancos de dados separados para leitura e escrita
   - Otimização de consultas para leitura

4. **Otimização de Imagens**:
   - URLs otimizadas para imagens de produtos

## Como Executar

### Pré-requisitos

- Docker e Docker Compose
- Node.js 16+
- npm ou yarn

### Passos

1. Clone o repositório:
   ```bash
   git clone https://github.com/fcx/seller-center-orders.git
   cd seller-center-orders
   ```

2. Configure os arquivos de ambiente:
   ```bash
   cp orders-microservice-updated/.env.example orders-microservice-updated/.env
   cp bff-web-updated/.env.example bff-web-updated/.env
   ```

3. Inicie os serviços com Docker Compose:
   ```bash
   docker-compose up -d
   ```

4. Acesse:
   - BFF API: http://localhost:4000
   - Microsserviço API: http://localhost:3000
   - Kafka UI: http://localhost:8080

## Próximos Passos

1. Implementar testes automatizados para o fluxo de mensageria
2. Adicionar monitoramento e alertas para falhas no processamento de mensagens
3. Implementar circuit breaker para comunicação entre BFF e microsserviço
4. Adicionar suporte a eventos de atualização de status de pedidos
