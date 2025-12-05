import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateNewOrderUseCase } from '../../../application/create-new-order/create-new-order.usecase';
export declare class OrderCreatedConsumer implements OnModuleInit {
    private readonly configService;
    private readonly createNewOrderUseCase;
    private readonly logger;
    private consumer;
    constructor(configService: ConfigService, createNewOrderUseCase: CreateNewOrderUseCase);
    onModuleInit(): Promise<void>;
    private run;
}
