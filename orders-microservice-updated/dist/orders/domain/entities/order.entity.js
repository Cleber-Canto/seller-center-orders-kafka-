"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderEntity = void 0;
const order_status_enum_1 = require("../enums/order-status.enum");
const order_product_entity_1 = require("./order-product.entity");
const money_vo_1 = require("../value-objects/money.vo");
class OrderEntity {
    constructor(orderId, customer, shippingAddress, seller, orderPackage) {
        this.orderId = orderId;
        this.customer = customer;
        this.shippingAddress = shippingAddress;
        this.seller = seller;
        this.orderPackage = orderPackage;
    }
    get status() {
        if (this.orderPackage && this.orderPackage.length > 0) {
            return this.orderPackage[0].status;
        }
        return order_status_enum_1.OrderStatus.ABERTO;
    }
    get orderDate() {
        if (this.orderPackage && this.orderPackage.length > 0) {
            return this.orderPackage[0].orderDatetime;
        }
        return new Date();
    }
    get products() {
        if (!this.orderPackage || this.orderPackage.length === 0) {
            return [];
        }
        const allProducts = [];
        this.orderPackage.forEach(pkg => {
            if (pkg.orderPackageItems && pkg.orderPackageItems.length > 0) {
                pkg.orderPackageItems.forEach(item => {
                    allProducts.push(new order_product_entity_1.OrderProductEntity(item.productId, item.sku, item.title, item.quantity, item.unitPrice, item.shippingModel, item.imageUrl, item.optimizedImageUrl));
                });
            }
        });
        return allProducts;
    }
    get totalPrice() {
        if (!this.orderPackage || this.orderPackage.length === 0) {
            return money_vo_1.Money.zero();
        }
        return this.orderPackage.reduce((acc, pkg) => acc.add(pkg.totalPrice), money_vo_1.Money.zero());
    }
    changeStatus(newStatus) {
        if (!this.orderPackage || this.orderPackage.length === 0) {
            throw new Error('Pedido não possui pacotes para atualizar o status.');
        }
        if (this.status === order_status_enum_1.OrderStatus.FINALIZADO && newStatus === order_status_enum_1.OrderStatus.ABERTO) {
            throw new Error('Não é permitido reabrir um pedido já finalizado.');
        }
        this.orderPackage.forEach(pkg => {
            pkg.status = newStatus;
        });
    }
}
exports.OrderEntity = OrderEntity;
//# sourceMappingURL=order.entity.js.map