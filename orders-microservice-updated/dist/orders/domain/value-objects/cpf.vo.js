"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cpf = void 0;
class Cpf {
    constructor(value) {
        this.value = value;
        if (!/^\d{11}$/.test(value)) {
            throw new Error('CPF inválido');
        }
    }
}
exports.Cpf = Cpf;
//# sourceMappingURL=cpf.vo.js.map