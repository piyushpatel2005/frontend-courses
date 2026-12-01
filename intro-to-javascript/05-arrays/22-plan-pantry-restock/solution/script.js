const pantry = [
  ["Tea", 2],
  ["Cups", 8],
  ["Napkins", 4],
  ["Fruit", 10],
];

function lowStock(stock, target) {
  return stock.filter((pair) => pair[1] < target);
}

function orderLowStock(low) {
  return low.slice().sort((a, b) => a[1] - b[1]);
}

function refillNames(ordered) {
  return ordered.map((pair) => pair[0]);
}

function missingUnits(ordered, target) {
  return ordered.reduce((sum, pair) => sum + target - pair[1], 0);
}

function planRefills(stock, target) {
  const ordered = orderLowStock(lowStock(stock, target));
  return [refillNames(ordered), missingUnits(ordered, target)];
}

// Supplied probes: leave these in place.
console.log(
  `Low: ${JSON.stringify(lowStock(pantry, 6))} | ${JSON.stringify(
    lowStock(
      [
        ["Equal", 6],
        ["Empty", 0],
      ],
      6,
    ),
  )} | Empty: ${JSON.stringify(lowStock([], 6))} | Input: ${JSON.stringify(pantry)}`,
);
const low = [
  ["Medium", 12],
  ["Low", 2],
];
console.log(
  `Order: ${JSON.stringify(orderLowStock(low))} | Input: ${JSON.stringify(low)} | Empty: ${JSON.stringify(orderLowStock([]))}`,
);
console.log(
  `Names: ${JSON.stringify(
    refillNames([
      ["Low", 1],
      ["Medium", 3],
    ]),
  )} | ${JSON.stringify(refillNames([]))}`,
);
console.log(
  `Missing: ${missingUnits(
    [
      ["Low", 1],
      ["Medium", 3],
    ],
    4,
  )},${missingUnits([], 4)},${missingUnits([["Zero", 0]], 4)}`,
);
const stock = [
  ["Medium", 3],
  ["Low", 1],
];
console.log(
  `Plan: ${JSON.stringify(planRefills(stock, 4))} | Full: ${JSON.stringify(planRefills([["Full", 6]], 6))} | Empty: ${JSON.stringify(planRefills([], 6))} | Input: ${JSON.stringify(stock)}`,
);
console.log(
  `Pantry: ${JSON.stringify(planRefills(pantry, 6))} | Input: ${JSON.stringify(pantry)}`,
);
