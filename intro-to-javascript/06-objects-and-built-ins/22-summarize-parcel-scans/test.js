test("Step 1: parse the scan array", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Parsed scans: true|Dock|T1|0"),
    true,
    "Expected `Parsed scans: true|Dock|T1|0`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});

test("Step 2: collect distinct tracking IDs", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes("Unique IDs: true|2|true|true|true|0|true"),
    true,
    "Expected `Unique IDs: true|2|true|true|true|0|true`. Compare the supplied values in order; a pending line includes the actual error.",
  );
});

test("Step 3: combine counts and unique IDs", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "Scan report: true|2|1|true|2|true|true|0|0|true|true",
    ),
    true,
    "Expected `Scan report: true|2|1|true|2|true|true|0|0|true|true`. The final two fields must confirm the tracking IDs, not zone names.",
  );
});
