/**
 * Entidade que representa um Produto dentro de um Pedido.
 * Atualizada para incluir campos adicionais conforme o modelo JSON.
 */
export class OrderProductEntity {
	constructor(
		public readonly productId: number,
		public readonly sku: string,
		public readonly title: string,
		public readonly quantity: number,
		public readonly unitPrice: number,
		public readonly shippingModel: string,
		public readonly imageUrl: string,
		public readonly optimizedImageUrl: string,
	) {}

	/**
	 * Calcula o preço total do produto (quantidade * preço unitário)
	 */
	get totalPrice(): number {
		return this.quantity * this.unitPrice;
	}
}
