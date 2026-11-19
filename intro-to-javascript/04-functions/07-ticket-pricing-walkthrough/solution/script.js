function simpleLabel(name, tier = "standard") {
  return `${name}: ${tier}`;
}
console.log(simpleLabel("Mira"));
console.log(simpleLabel("Omar", "supporter"));
console.log(simpleLabel("Nia", undefined));
console.log(simpleLabel("Ari", null));
