"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Money = void 0;
class Money {
    constructor(amount, currency = 'BRL') {
        this.amount = amount;
        this.currency = currency;
    }
    static zero(currency = 'BRL') {
        return new Money(0, currency);
    }
    add(other) {
        if (this.currency !== other.currency) {
            throw new Error('Currency mismatch');
        }
        return new Money(this.amount + other.amount, this.currency);
    }
    subtract(other) {
        if (this.currency !== other.currency) {
            throw new Error('Currency mismatch');
        }
        return new Money(this.amount - other.amount, this.currency);
    }
    multiply(factor) {
        return new Money(this.amount * factor, this.currency);
    }
    get value() {
        return this.amount;
    }
    get code() {
        return this.currency;
    }
    equals(other) {
        return this.amount === other.amount && this.currency === other.currency;
    }
    toString() {
        return `${this.amount.toFixed(2)} ${this.currency}`;
    }
}
exports.Money = Money;
//# sourceMappingURL=money.vo.js.map