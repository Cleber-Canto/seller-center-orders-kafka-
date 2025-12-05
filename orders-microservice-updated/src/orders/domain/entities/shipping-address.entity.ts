import { PostalCode } from "../value-objects/postal-code.vo";

export class ShippingAddressEntity {
  constructor(
    public street: string,
    public number: string,
    public zipCode: PostalCode,
    public city: string,
    public state: string,
  ) {}
}
