const baseNumbers = [1, 2, 3, 4, 5];

const middleNumbers = baseNumbers.slice(1, 4);
console.log(
  `Middle: ${middleNumbers.join(",")} | Source: ${baseNumbers.join(",")}`,
);

const copiedNumbers = baseNumbers.slice();
// Supplied mutation probe: leave this in place.
copiedNumbers.pop();
console.log(
  `Copy after pop: ${copiedNumbers.join(",")} | Source: ${baseNumbers.join(",")}`,
);
