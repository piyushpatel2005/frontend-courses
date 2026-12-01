// TODO 1: Complete nextId(integerText) to convert the string directly to BigInt, add 1n, and return the BigInt result.
function nextId(integerText) {
  return null;
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Next IDs: " +
      `${typeof nextId("9007199254740993")}|${nextId("9007199254740993")}|${nextId("9007199254740994")}|${nextId("0")}|${nextId("-2")}`,
  );
} catch (error) {
  console.log("Next IDs: pending" + " - " + String(error));
}
