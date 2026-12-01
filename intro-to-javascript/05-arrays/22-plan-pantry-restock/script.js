const pantry = [
  ["Tea", 2],
  ["Cups", 8],
  ["Napkins", 4],
  ["Fruit", 10],
];

function lowStock(stock, target) {
  // TODO: Step 1: Select whole pairs with counts below target.
  return [];
}

function orderLowStock(low) {
  // TODO: Step 2: Return a copy sorted by numeric count.
  return [];
}

function refillNames(ordered) {
  // TODO: Step 3: Return the names in order.
  return [];
}

function missingUnits(ordered, target) {
  // TODO: Step 4: Total the missing units starting from zero.
  return 0;
}

function planRefills(stock, target) {
  // TODO: Step 5: Combine the four helpers into a plan.
  return [[], 0];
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
