export class Sku {
  constructor(private readonly value: string) {
    if (!value) throw new Error('Invalid SKU');
  }

  getValue() {
    return this.value;
  }
}
