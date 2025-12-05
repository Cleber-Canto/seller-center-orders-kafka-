import { Cpf } from '@/orders/domain/value-objects/cpf.vo';

/**
 * Entidade que representa um Cliente.
 */
export class CustomerEntity {
	constructor(
		public readonly customerId: string,
		public readonly name: string,
		public readonly cpf: Cpf,
		public readonly rating: number | null,
	) {}
}
