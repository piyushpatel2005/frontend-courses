test("Defer the supplied external script", () => {
  const tag = document.getElementById("page-script");
  assert.exists(tag);
  assert.equal(tag.tagName, "SCRIPT");
  assert.equal(tag.parentElement, document.head);
  assert.equal(tag.defer, true);
});
