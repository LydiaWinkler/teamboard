"use strict";
function discountTs(price, percentage) {
    return price - (price * percentage) / 100;
}
console.log(discountTs(100, "10"));
console.log(discountTs(100, null));
console.log(discountTs(100, []));
