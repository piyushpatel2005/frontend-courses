test("Return the current body element", () => {
  assert.equal(getPageBody(), document.body);
  assert.notEqual(getPageBody(), document.documentElement);
  assert.equal(getPageBody(), getPageBody());
});
