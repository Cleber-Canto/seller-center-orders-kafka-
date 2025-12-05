export declare class CreateNewOrderInput {
    orderId: string;
    customer: {
        customerId: string;
        name: string;
        cpf: any;
        rating: number;
    };
    shippingAddress: {
        shippingAddressId: string;
        street: string;
        number: string;
        zipCode: any;
        city: string;
        state: string;
    };
    seller: {
        sellerId: string;
        sellerName: string;
        cpfCnpj: string;
    };
    orderPackages: {
        orderPackageId: string;
        status: string;
        orderDatetime: Date;
        deliveryDeadline: Date;
        newDeliveryDeadline?: Date | null;
        discount: number;
        carrier: string;
        shippingType: string;
        shippingCost: number;
        commission: number;
        totalPrice: number;
        customerId: string;
        shippingAddressId: string;
        sellerId: string;
        orderId: string;
        orderPackageItems: any[];
    }[];
}
