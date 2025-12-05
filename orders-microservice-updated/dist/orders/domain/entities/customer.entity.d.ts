import { Cpf } from '@/orders/domain/value-objects/cpf.vo';
export declare class CustomerEntity {
    readonly customerId: string;
    readonly name: string;
    readonly cpf: Cpf;
    readonly rating: number | null;
    constructor(customerId: string, name: string, cpf: Cpf, rating: number | null);
}
