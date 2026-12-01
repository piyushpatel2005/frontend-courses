function addLabels(numbers, labels) {
  numbers.forEach((number) => {
    labels.push(`Number: ${number}`);
  });
  return labels;
}

// Supplied probes: leave these in place.
const numbers = [1, 2, 3];
console.log(`Labels: ${addLabels(numbers, ["Start"]).join(" | ")}`);
console.log(`Source: ${numbers.join(",")}`);
console.log(`Other: ${addLabels([0, -2], []).join(" | ")}`);
console.log(`Empty: ${addLabels([], ["Keep"]).join(" | ")}`);
