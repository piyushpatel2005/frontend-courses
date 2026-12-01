// TODO 1: Implement recursive flatten(items) to return a new flat array of all non-array values in order. Keep the input and its nested arrays unchanged; empty arrays contribute no values.
function flatten(items) {
  return [];
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const input = [1, [2, [3]], [], [0, false, null, "x"]];
        const before = JSON.stringify(input);
        const result = flatten(input);
        const unchanged = JSON.stringify(input) === before;
        const values = JSON.stringify(result) === '[1,2,3,0,false,null,"x"]';
        if (!Array.isArray(result)) return false;
        result.push(9);
        return (
          unchanged &&
          values &&
          JSON.stringify(input) === before &&
          JSON.stringify(flatten([[9], [], [8, [7]]])) === "[9,8,7]" &&
          JSON.stringify(flatten([[], [[]]])) === "[]"
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
