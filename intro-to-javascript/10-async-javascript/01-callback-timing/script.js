function scheduleCue(label, callback) {
  // TODO: Step 1 - call callback(label) inside a zero-delay timer.
}

const cueOrder = ["Start"];
scheduleCue("doors", (label) => {
  cueOrder.push(`Cue: ${label}`);
  console.log(cueOrder.join(" | "));
});
cueOrder.push("Registered");
