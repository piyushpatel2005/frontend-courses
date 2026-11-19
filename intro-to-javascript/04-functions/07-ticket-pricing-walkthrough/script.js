// TODO 1: Give tier a standard default.
function simpleLabel(name, tier) {
  return `${name}: ${tier}`;
}
console.log(simpleLabel("Mira"));
console.log(simpleLabel("Omar", "supporter"));
console.log(simpleLabel("Nia", undefined));
console.log(simpleLabel("Ari", null));
