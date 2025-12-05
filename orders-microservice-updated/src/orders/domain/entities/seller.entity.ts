/**
 * Entidade que representa um Vendedor.
 */
export class SellerEntity {
	constructor(
		public readonly sellerId: string,
		public readonly sellerName: string,
		public readonly cpfCnpj: string,
	) {}
}
