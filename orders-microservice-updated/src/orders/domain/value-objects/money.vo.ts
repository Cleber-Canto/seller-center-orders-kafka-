/**
 * Value Object que representa valores monetários.
 * Encapsula a lógica de soma, comparação e moeda.
 */
export class Money {
  private readonly amount: number;
  private readonly currency: string;

  constructor(amount: number, currency = 'BRL') {
    this.amount = amount;
    this.currency = currency;
  }

  /**
   * Retorna um valor monetário zero.
   */
  static zero(currency = 'BRL'): Money {
    return new Money(0, currency);
  }

  /**
   * Soma dois valores monetários.
   * Lança erro se as moedas forem diferentes.
   */
  add(other: Money): Money {
    if (this.currency !== other.currency) {
      throw new Error('Currency mismatch');
    }
    return new Money(this.amount + other.amount, this.currency);
  }

  /**
   * Subtrai dois valores monetários.
   */
  subtract(other: Money): Money {
    if (this.currency !== other.currency) {
      throw new Error('Currency mismatch');
    }
    return new Money(this.amount - other.amount, this.currency);
  }

  /**
   * Multiplica o valor monetário por um fator numérico.
   */
  multiply(factor: number): Money {
    return new Money(this.amount * factor, this.currency);
  }

  /**
   * Retorna o valor numérico encapsulado.
   */
  get value(): number {
    return this.amount;
  }

  /**
   * Retorna o código da moeda (ex: BRL, USD).
   */
  get code(): string {
    return this.currency;
  }

  /**
   * Compara igualdade entre dois valores monetários.
   */
  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  /**
   * Representação em string (ex: "100 BRL").
   */
  toString(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }
}
