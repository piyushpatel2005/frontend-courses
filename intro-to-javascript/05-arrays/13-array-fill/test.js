test("Step 1: Fill a copied range", () => {
  const lines = OUTPUT.trim().split("\n");
  for (const line of [
    "Range: A,X,X,X,E | source: A,B,C,D,E | copy: true",
    "After edit: A,B,C,D,E",
    "Whole: no,no",
    "No range: a,b",
    "Empty: 0 | copy: true",
  ]) {
    assert.equal(lines.includes(line), true, `Expected \`${line}\``);
  }
});
