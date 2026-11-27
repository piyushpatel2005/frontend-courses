test("The opening tag is visible as text", () => {
  const sample = document.querySelector("p code");
  assert.exists(sample, "Keep the `code` element in the first paragraph.");
  assert.equal(sample.textContent.trim(), "<em>", "Show `<em>` as text using character references for the angle brackets.");
  assert.equal(sample.childElementCount, 0, "Put text inside `code`, not a nested HTML element.");
});

test("The measurement stays together", () => {
  const measurement = document.querySelector("p span");
  assert.exists(measurement, "Keep the measurement in its `span`.");
  assert.equal(measurement.textContent.trim(), "12\u00a0cm", "Join `12` and `cm` with a non-breaking space such as `&nbsp;`.");
});
