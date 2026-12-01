function shippingFee(weight) {
  if (weight <= 2) return 4;
  return 7;
}
console.log(
  `Base fees: ${shippingFee(1)},${shippingFee(2)},${shippingFee(2.5)}`,
);
function shippingLabel(code, weight, service = "regular") {
  const fee = shippingFee(weight) + expressExtra(service);
  return `${code}: ${service} $${fee}`;
}
console.log(
  `Regular: ${shippingLabel("PK-1", 1)} | ${shippingLabel("PK-8", 3, "regular")}`,
);
function expressExtra(service) {
  if (service === "express") return 3;
  return 0;
}
console.log(
  `Extra fees: ${expressExtra("express")},${expressExtra("regular")}`,
);
console.log(
  `Express: ${shippingLabel("PK-7", 3, "express")} | ${shippingLabel("PK-2", 1, "express")}`,
);
console.log(`Regular label: ${shippingLabel("PK-8", 3, "regular")}`);
