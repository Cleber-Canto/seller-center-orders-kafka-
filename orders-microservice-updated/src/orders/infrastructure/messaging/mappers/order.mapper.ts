import { CreateNewOrderInput } from '../../../application/create-new-order/create-new-order.input';
import { OrderStatus } from '@/orders/domain/enums/order-status.enum';
import { FreightType } from '@/orders/domain/enums/freight-type.enum';
import { Cpf } from '@/orders/domain/value-objects/cpf.vo';
import { PostalCode } from '@/orders/domain/value-objects/postal-code.vo';
import { Sku } from '@/orders/domain/value-objects/sku.vo';
import { Money } from '@/orders/domain/value-objects/money.vo';

export class OrderMapper {
  static toCreateOrderInput(orderData: any): CreateNewOrderInput {
    const customer = {
      customerId: orderData.Customer.CustomerId,
      name: orderData.Customer.Name,
      cpf: new Cpf(orderData.Customer.Cpf),
      rating: orderData.Customer.Rating,
    };

    const shippingAddress = {
      shippingAddressId: orderData.ShippingAddress.ShippingAddressId,
      street: orderData.ShippingAddress.Street,
      number: orderData.ShippingAddress.Number,
      zipCode: new PostalCode(orderData.ShippingAddress.ZipCode),
      city: orderData.ShippingAddress.City,
      state: orderData.ShippingAddress.State,
    };

    const seller = {
      sellerId: orderData.Seller?.SellerId,
      sellerName: orderData.Seller?.SellerName,
      cpfCnpj: orderData.Seller?.CpfCnpj,
    };

    const orderPackages = orderData.OrderPackage.map((pkg: any) => {
      const orderPackageItems = pkg.OrderPackageItem.map((item: any) => ({
        productId: item.ProductId,
        sku: new Sku(item.Sku),
        title: item.Title,
        quantity: item.Quantity,
        unitPrice: new Money(item.UnitPrice, 'BRL'),
        totalItemPrice: new Money(item.TotalItemPrice ?? item.Quantity * item.UnitPrice, 'BRL'),
        imageUrl: item.ImageUrl,
        optimizedImageUrl: item.OptimizedImageUrl ?? item.ImageUrl,
        shippingModel: item.ShippingModel,
      }));

      return {
        orderPackageId: pkg.OrderPackageId,
        status: pkg.Status as OrderStatus, // ✅ enum
        orderDatetime: new Date(pkg.OrderDatetime),
        deliveryDeadline: new Date(pkg.DeliveryDeadline),
        newDeliveryDeadline: pkg.NewDeliveryDeadline ? new Date(pkg.NewDeliveryDeadline) : null,
        discount: new Money(pkg.Discount ?? 0, 'BRL'),
        carrier: pkg.Carrier,
        shippingType: pkg.ShippingType as FreightType, // ✅ enum
        shippingCost: new Money(pkg.ShippingCost ?? 0, 'BRL'),
        commission: new Money(pkg.Commission ?? 0, 'BRL'),
        totalPrice: new Money(pkg.TotalPrice ?? 0, 'BRL'),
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
