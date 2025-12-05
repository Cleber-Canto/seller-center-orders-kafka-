"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderMapper = void 0;
const cpf_vo_1 = require("../../../domain/value-objects/cpf.vo");
const postal_code_vo_1 = require("../../../domain/value-objects/postal-code.vo");
const sku_vo_1 = require("../../../domain/value-objects/sku.vo");
const money_vo_1 = require("../../../domain/value-objects/money.vo");
class OrderMapper {
    static toCreateOrderInput(orderData) {
        const customer = {
            customerId: orderData.Customer.CustomerId,
            name: orderData.Customer.Name,
            cpf: new cpf_vo_1.Cpf(orderData.Customer.Cpf),
            rating: orderData.Customer.Rating,
        };
        const shippingAddress = {
            shippingAddressId: orderData.ShippingAddress.ShippingAddressId,
            street: orderData.ShippingAddress.Street,
            number: orderData.ShippingAddress.Number,
            zipCode: new postal_code_vo_1.PostalCode(orderData.ShippingAddress.ZipCode),
            city: orderData.ShippingAddress.City,
            state: orderData.ShippingAddress.State,
        };
        const seller = {
            sellerId: orderData.Seller?.SellerId,
            sellerName: orderData.Seller?.SellerName,
            cpfCnpj: orderData.Seller?.CpfCnpj,
        };
        const orderPackages = orderData.OrderPackage.map((pkg) => {
            const orderPackageItems = pkg.OrderPackageItem.map((item) => ({
                productId: item.ProductId,
                sku: new sku_vo_1.Sku(item.Sku),
                title: item.Title,
                quantity: item.Quantity,
                unitPrice: new money_vo_1.Money(item.UnitPrice, 'BRL'),
                totalItemPrice: new money_vo_1.Money(item.TotalItemPrice ?? item.Quantity * item.UnitPrice, 'BRL'),
                imageUrl: item.ImageUrl,
                optimizedImageUrl: item.OptimizedImageUrl ?? item.ImageUrl,
                shippingModel: item.ShippingModel,
            }));
            return {
                orderPackageId: pkg.OrderPackageId,
                status: pkg.Status,
                orderDatetime: new Date(pkg.OrderDatetime),
                deliveryDeadline: new Date(pkg.DeliveryDeadline),
                newDeliveryDeadline: pkg.NewDeliveryDeadline ? new Date(pkg.NewDeliveryDeadline) : null,
                discount: new money_vo_1.Money(pkg.Discount ?? 0, 'BRL'),
                carrier: pkg.Carrier,
                shippingType: pkg.ShippingType,
                shippingCost: new money_vo_1.Money(pkg.ShippingCost ?? 0, 'BRL'),
                commission: new money_vo_1.Money(pkg.Commission ?? 0, 'BRL'),
                totalPrice: new money_vo_1.Money(pkg.TotalPrice ?? 0, 'BRL'),
                customerId: pkg.CustomerId,
                shippingAddressId: pkg.ShippingAddressId,
                sellerId: pkg.SellerId,
                orderId: pkg.OrderId,
                orderPackageItems,
            };
        });
        return {
            orderId: orderData.OrderId,
            customer,
            shippingAddress,
            seller,
            orderPackages,
        };
    }
}
exports.OrderMapper = OrderMapper;
//# sourceMappingURL=order.mapper.js.map