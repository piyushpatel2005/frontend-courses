test("Return the immediate parent element", () => {
  for (const el of [document.querySelector(".featured"), document.querySelector("article"), document.documentElement, document.createElement("span")]) {
    assert.equal(getParent(el), el.parentElement);
  }
});
test("Return the first direct element child", () => {
  const article = document.querySelector("article");
  assert.equal(getFirstElementChild(article), article.querySelector("h2"));
  const box = document.createElement("div");
  box.append(document.createTextNode("\n "));
  assert.equal(getFirstElementChild(box), undefined);
  const span = document.createElement("span");
  box.append(span);
  assert.equal(getFirstElementChild(box), span);
  span.remove();
  assert.equal(getFirstElementChild(box), undefined);
});
