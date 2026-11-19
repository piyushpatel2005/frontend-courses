function addLabels(numbers, labels) {
  // TODO: Step 1: Append one formatted label for each number.
  return labels;
}

// Supplied probes: leave these in place.
const numbers = [1, 2, 3];
console.log(`Labels: ${addLabels(numbers, ["Start"]).join(" | ")}`);
console.log(`Source: ${numbers.join(",")}`);
console.log(`Other: ${addLabels([0, -2], []).join(" | ")}`);
console.log(`Empty: ${addLabels([], ["Keep"]).join(" | ")}`);
