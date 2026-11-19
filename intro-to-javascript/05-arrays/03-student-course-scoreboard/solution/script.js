const scores = [84, 91, 76];

// Supplied from the previous lesson.
function courseAverage(values) {
  if (values.length === 0) return null;
  let total = 0;
  for (const value of values) total += value;
  return total / values.length;
}

function topScore(values) {
  let top = values[0];
  for (const value of values) {
    if (value > top) top = value;
  }
  return top;
}

// Supplied probes: leave these calls in place.
console.log(`Average: ${courseAverage(scores)} | Top: ${topScore(scores)}`);
console.log(`Middle: ${topScore([3, 8, 4])}`);
console.log(`Negative: ${topScore([-5, -2, -9])}`);
console.log(`Single: ${topScore([7])}`);
console.log(`Repeated: ${topScore([4, 4])}`);
