/**
 * Entidade que representa um Item de Pacote de Pedido.
 */
export class OrderPackageItemEntity {
	constructor(
		public readonly productId: number,
		public readonly sku: string,
		public readonly title: string,
		public readonly quantity: number,
		public readonly unitPrice: number,
		public readonly totalItemPrice: number,
		public readonly imageUrl: string,
		public readonly optimizedImageUrl: string,
		public readonly shippingModel: string,
	) {}
}
