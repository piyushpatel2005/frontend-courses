test("Second column descriptor covers two slots", () => {
  const el = document.querySelector("table > colgroup > col:nth-child(2)");
  assert.exists(el, "Change the second `<col>` to `span=\"2\"` so it describes both numeric columns. The first `col` continues to describe Shelf.");
  assert.equal(el.getAttribute("span") === "2", true, "Change the second `<col>` to `span=\"2\"` so it describes both numeric columns. The first `col` continues to describe Shelf.");
});
