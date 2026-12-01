const baseNumbers = [1, 2, 3, 4, 5];

// TODO: Step 1: Copy indices 1 through 3 with slice.
const middleNumbers = [];
console.log(
  `Middle: ${middleNumbers.join(",")} | Source: ${baseNumbers.join(",")}`,
);

// TODO: Step 2: Copy the whole source with slice.
const copiedNumbers = [];
// Supplied mutation probe: leave this in place.
copiedNumbers.pop();
console.log(
  `Copy after pop: ${copiedNumbers.join(",")} | Source: ${baseNumbers.join(",")}`,
);
