"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderPackageEntity = void 0;
class OrderPackageEntity {
    constructor(orderPackageId, _status, orderDatetime, deliveryDeadline, newDeliveryDeadline, discount, carrier, shippingType, shippingCost, commission, totalPrice, customerId, shippingAddressId, sellerId, orderId, orderPackageItems) {
        this.orderPackageId = orderPackageId;
        this._status = _status;
        this.orderDatetime = orderDatetime;
        this.deliveryDeadline = deliveryDeadline;
        this.newDeliveryDeadline = newDeliveryDeadline;
        this.discount = discount;
        this.carrier = carrier;
        this.shippingType = shippingType;
        this.shippingCost = shippingCost;
        this.commission = commission;
        this.totalPrice = totalPrice;
        this.customerId = customerId;
        this.shippingAddressId = shippingAddressId;
        this.sellerId = sellerId;
        this.orderId = orderId;
        this.orderPackageItems = orderPackageItems;
    }
    get status() {
        return this._status;
    }
    set status(newStatus) {
        this._status = newStatus;
    }
    get totalItems() {
        if (!this.orderPackageItems) {
            return 0;
        }
        return this.orderPackageItems.reduce((total, item) => total + item.quantity, 0);
    }
}
exports.OrderPackageEntity = OrderPackageEntity;
//# sourceMappingURL=order-package.entity.js.map