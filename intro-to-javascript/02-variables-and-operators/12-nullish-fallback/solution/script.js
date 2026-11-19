const missingCount = undefined;
const zeroCount = 0;
const missingResult = missingCount ?? 10;
console.log("missing:", missingResult);
const zeroResult = zeroCount ?? 10;
console.log("zero:", zeroResult);
