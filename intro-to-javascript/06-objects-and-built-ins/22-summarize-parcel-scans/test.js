test("Summarize parcel scans: 1", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 1: true|Dock|T1|0"), true, "Check the supplied `CHECK 1` line.");
});

test("Summarize parcel scans: 2", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 2: true|2|true|true|true|0|true"), true, "Check the supplied `CHECK 2` line.");
});

test("Summarize parcel scans: 3", () => {
  assert.equal(OUTPUT.split(/\r?\n/).includes("CHECK 3: true|2|1|true|2|true|true|0|0"), true, "Check the supplied `CHECK 3` line.");
});
