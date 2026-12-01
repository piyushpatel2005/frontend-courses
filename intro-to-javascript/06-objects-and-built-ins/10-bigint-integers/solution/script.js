function nextId(integerText) {
  return BigInt(integerText) + 1n;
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
