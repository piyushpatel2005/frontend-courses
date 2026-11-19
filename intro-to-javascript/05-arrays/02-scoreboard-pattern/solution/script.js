function averageScore(scores) {
  if (scores.length === 0) return null;
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return total / scores.length;
}

// Supplied probes: leave these calls in place.
console.log(`Three: ${averageScore([60, 90, 75])}`);
console.log(`Four: ${averageScore([20, 40, 60, 80])}`);
console.log(`Single: ${averageScore([12])}`);
console.log(`Zero: ${averageScore([0])}`);
console.log(`Empty: ${averageScore([])}`);
