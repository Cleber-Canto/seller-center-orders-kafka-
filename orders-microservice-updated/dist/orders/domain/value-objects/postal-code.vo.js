"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostalCode = void 0;
class PostalCode {
    constructor(code) {
        if (!/^\d{8}$/.test(code)) {
            throw new Error('Invalid postal code. Must contain exactly 8 digits.');
        }
        this.code = code;
    }
    get value() {
        return this.code;
    }
    equals(other) {
        return this.code === other.code;
    }
    toString() {
        return this.code;
    }
}
exports.PostalCode = PostalCode;
//# sourceMappingURL=postal-code.vo.js.map