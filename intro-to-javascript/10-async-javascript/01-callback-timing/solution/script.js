function scheduleCue(label, callback) {
  setTimeout(() => callback(label), 0);
}

const cueOrder = ["Start"];
scheduleCue("doors", (label) => {
  cueOrder.push(`Cue: ${label}`);
  console.log(cueOrder.join(" | "));
});
cueOrder.push("Registered");
