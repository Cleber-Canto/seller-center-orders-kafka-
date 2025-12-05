"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderTypeOrmMapper = void 0;
const order_entity_1 = require("../../../domain/entities/order.entity");
const order_package_entity_1 = require("../../../domain/entities/order-package.entity");
const customer_entity_1 = require("../../../domain/entities/customer.entity");
const seller_entity_1 = require("../../../domain/entities/seller.entity");
const shipping_address_entity_1 = require("../../../domain/entities/shipping-address.entity");
const money_vo_1 = require("../../../domain/value-objects/money.vo");
const cpf_vo_1 = require("../../../domain/value-objects/cpf.vo");
const postal_code_vo_1 = require("../../../domain/value-objects/postal-code.vo");
class OrderTypeOrmMapper {
    static toDomain(model) {
        const customer = new customer_entity_1.CustomerEntity(model.customer.customerId, model.customer.name, new cpf_vo_1.Cpf(model.customer.cpf), model.customer.rating);
        const seller = new seller_entity_1.SellerEntity(model.seller.sellerId, model.seller.sellerName, model.seller.cpfCnpj);
        const address = new shipping_address_entity_1.ShippingAddressEntity(model.shippingAddress.street, model.shippingAddress.number, new postal_code_vo_1.PostalCode(model.shippingAddress.zipCode), model.shippingAddress.city, model.shippingAddress.state);
        const packages = (model.orderPackages || []).map(pkgModel => {
            return new order_package_entity_1.OrderPackageEntity(pkgModel.orderPackageId, pkgModel.status, new Date(pkgModel.orderDatetime), new Date(pkgModel.deliveryDeadline), pkgModel.newDeliveryDeadline ? new Date(pkgModel.newDeliveryDeadline) : null, new money_vo_1.Money(pkgModel.discount, 'BRL'), pkgModel.carrier, pkgModel.shippingType, new money_vo_1.Money(pkgModel.shippingCost, 'BRL'), new money_vo_1.Money(pkgModel.commission, 'BRL'), new money_vo_1.Money(pkgModel.totalPrice, 'BRL'), pkgModel.customerId, pkgModel.shippingAddressId, pkgModel.sellerId, pkgModel.orderId, pkgModel.orderPackageItems);
        });
        return new order_entity_1.OrderEntity(model.id, customer, address, seller, packages);
    }
    static toPersistence(order) {
        return {
            id: order.orderId,
            customer: {
                customerId: order.customer.customerId,
                name: order.customer.name,
                cpf: order.customer.cpf.value,
                rating: order.customer.rating,
            },
            seller: {
                sellerId: order.seller.sellerId,
                sellerName: order.seller.sellerName,
                cpfCnpj: order.seller.cpfCnpj,
            },
            shippingAddress: {
                street: order.shippingAddress.street,
                number: order.shippingAddress.number,
                zipCode: order.shippingAddress.zipCode.value,
                city: order.shippingAddress.city,
                state: order.shippingAddress.state,
            },
            orderPackages: order.orderPackage.map(pkg => ({
                orderPackageId: pkg.orderPackageId,
                status: pkg.status,
                orderDatetime: pkg.orderDatetime,
                deliveryDeadline: pkg.deliveryDeadline,
                newDeliveryDeadline: pkg.newDeliveryDeadline,
                discount: pkg.discount.value,
                carrier: pkg.carrier,
                shippingType: pkg.shippingType,
                shippingCost: pkg.shippingCost.value,
                commission: pkg.commission.value,
                totalPrice: pkg.totalPrice.value,
                customerId: pkg.customerId,
                shippingAddressId: pkg.shippingAddressId,
                sellerId: pkg.sellerId,
                orderId: pkg.orderId,
                orderPackageItems: pkg.orderPackageItems,
            })),
            totalPrice: order.totalPrice.value,
        };
    }
}
exports.OrderTypeOrmMapper = OrderTypeOrmMapper;
//# sourceMappingURL=order-typeorm.mapper.js.map