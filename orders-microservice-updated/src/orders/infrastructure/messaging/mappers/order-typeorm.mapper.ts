import { OrderEntity } from '../../../domain/entities/order.entity';
import { OrderPackageEntity } from '../../../domain/entities/order-package.entity';
import { CustomerEntity } from '../../../domain/entities/customer.entity';
import { SellerEntity } from '../../../domain/entities/seller.entity';
import { ShippingAddressEntity } from '../../../domain/entities/shipping-address.entity';
import { Money } from '../../../domain/value-objects/money.vo';
import { Cpf } from '../../../domain/value-objects/cpf.vo';
import { PostalCode } from '../../../domain/value-objects/postal-code.vo';
import { OrderModel } from '../../database/typeorm/models/order.model';

export class OrderTypeOrmMapper {
  /**
   * Converte um OrderModel (TypeORM) para OrderEntity (Domínio).
   */
  static toDomain(model: OrderModel): OrderEntity {
    const customer = new CustomerEntity(
      model.customer.customerId,
      model.customer.name,
      new Cpf(model.customer.cpf),
      model.customer.rating,
    );

    const seller = new SellerEntity(
      model.seller.sellerId,
      model.seller.sellerName,
      model.seller.cpfCnpj,
    );

    const address = new ShippingAddressEntity(
      model.shippingAddress.street,
      model.shippingAddress.number,
      new PostalCode(model.shippingAddress.zipCode),
      model.shippingAddress.city,
      model.shippingAddress.state,
    );

    const packages = (model.orderPackages || []).map(pkgModel => {
      return new OrderPackageEntity(
        pkgModel.orderPackageId,
        pkgModel.status, // OrderStatus
        new Date(pkgModel.orderDatetime),
        new Date(pkgModel.deliveryDeadline),
        pkgModel.newDeliveryDeadline ? new Date(pkgModel.newDeliveryDeadline) : null,
        new Money(pkgModel.discount, 'BRL'),
        pkgModel.carrier,
        pkgModel.shippingType, // FreightType
        new Money(pkgModel.shippingCost, 'BRL'),
        new Money(pkgModel.commission, 'BRL'),
        new Money(pkgModel.totalPrice, 'BRL'),
        pkgModel.customerId,
        pkgModel.shippingAddressId,
        pkgModel.sellerId,
        pkgModel.orderId,
        pkgModel.orderPackageItems, // adapte para OrderPackageItemEntity se necessário
      );
    });

    return new OrderEntity(
      model.id,
      customer,
      address,
      seller,
      packages,
    );
  }

  /**
   * Converte um OrderEntity (Domínio) para OrderModel (TypeORM).
   */
  static toPersistence(order: OrderEntity): OrderModel {
    return {
      id: order.orderId,
      customer: {
        customerId: order.customer.customerId,
        name: order.customer.name,
        cpf: order.customer.cpf.value,
        rating: order.customer.rating,
      } as any,
      seller: {
        sellerId: order.seller.sellerId,
        sellerName: order.seller.sellerName,
        cpfCnpj: order.seller.cpfCnpj,
      } as any,
      shippingAddress: {
        street: order.shippingAddress.street,
        number: order.shippingAddress.number,
        zipCode: order.shippingAddress.zipCode.value,
        city: order.shippingAddress.city,
        state: order.shippingAddress.state,
      } as any,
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
        orderPackageItems: pkg.orderPackageItems as any,
      })),
      totalPrice: order.totalPrice.value,
    } as unknown as OrderModel;
  }
}
