/**
 * Value Object que representa um CEP (Código Postal).
 * - Deve conter exatamente 8 dígitos numéricos.
 * - Encapsula a lógica de validação e acesso ao valor.
 */
export class PostalCode {
  private readonly code: string;

  constructor(code: string) {
    if (!/^\d{8}$/.test(code)) {
      throw new Error('Invalid postal code. Must contain exactly 8 digits.');
    }
    this.code = code;
  }

  /**
   * Getter público para expor o valor do CEP.
   */
  get value(): string {
    return this.code;
  }

  /**
   * Método auxiliar para comparação de igualdade.
   */
  equals(other: PostalCode): boolean {
    return this.code === other.code;
  }

  /**
   * Representação em string (ex: "69000000").
   */
  toString(): string {
    return this.code;
  }
}
