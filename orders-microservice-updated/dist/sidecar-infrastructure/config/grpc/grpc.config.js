"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.grpcConfig = void 0;
const microservices_1 = require("@nestjs/microservices");
const path_1 = require("path");
const grpcConfig = (configService) => {
    return {
        transport: microservices_1.Transport.GRPC,
        options: {
            package: ['orders'],
            protoPath: [
                (0, path_1.join)(process.cwd(), 'src/orders/presentation/grpc/protos/orders.proto'),
            ],
            url: `0.0.0.0:${configService.get('GRPC_PORT', 50051)}`,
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
exports.grpcConfig = grpcConfig;
//# sourceMappingURL=grpc.config.js.map