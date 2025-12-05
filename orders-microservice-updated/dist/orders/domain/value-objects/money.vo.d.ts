export declare class Money {
    private readonly amount;
    private readonly currency;
    constructor(amount: number, currency?: string);
    static zero(currency?: string): Money;
    add(other: Money): Money;
    subtract(other: Money): Money;
    multiply(factor: number): Money;
    get value(): number;
    get code(): string;
    equals(other: Money): boolean;
    toString(): string;
}
