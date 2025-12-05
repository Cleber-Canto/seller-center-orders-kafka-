export class Cpf {
  constructor(public readonly value: string) {
    if (!/^\d{11}$/.test(value)) {
      throw new Error('CPF inválido');
    }
  }
}
