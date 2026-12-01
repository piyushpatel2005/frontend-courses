// TODO 1: Calculate the base fee.
function shippingFee(weight) {}
console.log(
  `Base fees: ${shippingFee(1)},${shippingFee(2)},${shippingFee(2.5)}`,
);
// TODO 2: Build regular labels using both fee helpers.
function shippingLabel(code, weight, service = "regular") {}
console.log(
  `Regular: ${shippingLabel("PK-1", 1)} | ${shippingLabel("PK-8", 3, "regular")}`,
);
// TODO 3: Add the express surcharge.
function expressExtra(service) {
  return 0;
}
console.log(
  `Extra fees: ${expressExtra("express")},${expressExtra("regular")}`,
);
console.log(
  `Express: ${shippingLabel("PK-7", 3, "express")} | ${shippingLabel("PK-2", 1, "express")}`,
);
// TODO 4: Log the regular label.
