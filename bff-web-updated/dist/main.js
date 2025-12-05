"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const orders_bff_module_1 = require("./orders/orders-bff.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(orders_bff_module_1.OrdersBffModule);
    await app.listen(process.env.APP_PORT || 4000);
    console.log(`🚀 BFF Web rodando na porta ${process.env.APP_PORT || 4000}`);
}
bootstrap();
//# sourceMappingURL=main.js.map