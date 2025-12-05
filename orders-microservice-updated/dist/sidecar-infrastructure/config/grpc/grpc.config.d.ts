import { GrpcOptions } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
export declare const grpcConfig: (configService: ConfigService) => GrpcOptions;
