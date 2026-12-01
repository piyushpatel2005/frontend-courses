// TODO 1: Complete pipeSteps(value, steps) to pass value through every function in steps, once and in array order. Return the last result, or the original value for an empty pipeline.
function pipeSteps(value, steps) {
  return undefined;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const calls = [];
        const steps = [
          (value) => {
            calls.push("add:" + value);
            return value + 3;
          },
          (value) => {
            calls.push("double:" + value);
            return value * 2;
          },
          (value) => {
            calls.push("label:" + value);
            return "Total " + value;
          },
        ];
        const result = pipeSteps(2, steps);
        const original = {};
        return (
          result === "Total 10" &&
          calls.join(",") === "add:2,double:5,label:10" &&
          steps.length === 3 &&
          pipeSteps(original, []) === original &&
          pipeSteps(" hi ", [
            (text) => text.trim(),
            (text) => text.toUpperCase(),
          ]) === "HI"
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
