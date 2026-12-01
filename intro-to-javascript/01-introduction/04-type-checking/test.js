test("Step 1: inspect the message type", () => {
  assert.equal(
    OUTPUT.trim(),
    "string",
    "Use `typeof message` to obtain the type label.",
  );
});
