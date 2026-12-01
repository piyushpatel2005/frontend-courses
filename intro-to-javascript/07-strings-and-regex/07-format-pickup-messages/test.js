test("Format a list of pickup messages: 1", () => {
  assert.equal(
    OUTPUT.split(/\r?\n/).includes(
      "CHECK 1: \"Hi Sal, pickup: 4 rice bags.\\nHi Jo, pickup: 1 tea.\"|\"\"|true",
    ),
    true,
    "Check the supplied `CHECK 1` line.",
  );
});
