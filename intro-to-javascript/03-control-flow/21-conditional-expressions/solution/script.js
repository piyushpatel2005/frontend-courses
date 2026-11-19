function entryLabel(canEnter) {
  return canEnter ? "Enter" : "Wait";
}
console.log(`labels: ${entryLabel(true)},${entryLabel(false)}`);
