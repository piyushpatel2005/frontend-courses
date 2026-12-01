test("Step 1: build the message", () => {
  assert.match(
    OUTPUT,
    /^Folder: 7 available$/m,
    "Insert both supplied values, keeping the colon and spaces in the requested message.",
  );
});
