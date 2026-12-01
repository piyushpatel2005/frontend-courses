// TODO 1: Complete repeatTransform(transform) so it returns a function that applies transform twice to its input, in order. Do not call transform until the returned function is called.
function repeatTransform(transform) {
  return undefined;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const calls = [];
        const addThree = repeatTransform((value) => {
          calls.push(value);
          return value + 3;
        });
        const notCalledYet = calls.length === 0;
        const double = repeatTransform((value) => value * 2);
        const wrap = repeatTransform((value) => "[" + value + "]");
        return (
          notCalledYet &&
          addThree(2) === 8 &&
          calls.join(",") === "2,5" &&
          double(-2) === -8 &&
          addThree(0) === 6 &&
          wrap("x") === "[[x]]"
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
