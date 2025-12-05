"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sku = void 0;
class Sku {
    constructor(value) {
        this.value = value;
        if (!value)
            throw new Error('Invalid SKU');
    }
    getValue() {
        return this.value;
    }
}
exports.Sku = Sku;
//# sourceMappingURL=sku.vo.js.map