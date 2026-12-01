function greet(name) {
  return `Hello, ${name}!`;
}
function itemLabel(name) {
  return `Item: ${name}`;
}
function applyLabel(format, value) {
  // TODO 1: Call the supplied function with value.
  return undefined;
}
console.log(
  `labels: ${applyLabel(greet, "Mira")} | ${applyLabel(itemLabel, "Folder")}`,
);
