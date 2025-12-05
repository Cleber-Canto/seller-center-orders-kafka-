import { PostalCode } from "../value-objects/postal-code.vo";
export declare class ShippingAddressEntity {
    street: string;
    number: string;
    zipCode: PostalCode;
    city: string;
    state: string;
    constructor(street: string, number: string, zipCode: PostalCode, city: string, state: string);
}
