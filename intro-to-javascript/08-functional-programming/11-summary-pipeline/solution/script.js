function pipeSteps(value, steps) {
  return steps.reduce((current, step) => step(current), value);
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
