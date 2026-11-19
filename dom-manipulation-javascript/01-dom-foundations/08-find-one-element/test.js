test("Return the first match or null", () => {
  for (const selector of ["#garden-status", ".tip", "h1", ".missing", ".tip"]) {
    assert.equal(findElement(selector), document.querySelector(selector));
  }
  assert.notEqual(findElement(".tip"), document.querySelectorAll(".tip")[1]);
});
