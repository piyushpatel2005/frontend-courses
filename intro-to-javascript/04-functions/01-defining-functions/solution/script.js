function greet(name) {
  return `Hello, ${name}!`;
}
function itemLabel(name) {
  return `Item: ${name}`;
}
function applyLabel(format, value) {
  return format(value);
}
console.log(
  `labels: ${applyLabel(greet, "Mira")} | ${applyLabel(itemLabel, "Folder")}`,
);
