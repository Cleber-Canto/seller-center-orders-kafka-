import { GrpcOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { ConfigService } from '@nestjs/config';

/**
 * Configuração do servidor gRPC.
 */
export const grpcConfig = (configService: ConfigService): GrpcOptions => {
  return {
    transport: Transport.GRPC,
    options: {
      package: ['orders'],
      protoPath: [
        // Sempre aponte para o arquivo ORIGINAL (src), nunca para dist
        join(process.cwd(), 'src/orders/presentation/grpc/protos/orders.proto'),
      ],
      url: `0.0.0.0:${configService.get<number>('GRPC_PORT', 50051)}`,
      loader: {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
      },
      maxReceiveMessageLength: 10 * 1024 * 1024,
      maxSendMessageLength: 10 * 1024 * 1024,
    },
  };
};
