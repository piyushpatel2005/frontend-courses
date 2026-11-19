test("Find the nearest article", () => {
  const articles = document.querySelectorAll("article");
  assert.equal(findCard(document.querySelector(".featured-tool")), articles[0]);
  assert.equal(findCard(articles[1].querySelector("span")), articles[1]);
  assert.equal(findCard(articles[0]), articles[0]);
  assert.equal(findCard(document.querySelector("main")), null);
  assert.equal(articles[0].dataset.featured, "yes");
  assert.equal(articles[1].hasAttribute("data-featured"), false);
  const outer = document.createElement("article");
  const inner = document.createElement("article");
  const wrapper = document.createElement("div");
  const label = document.createElement("span");
  outer.append(inner); inner.append(wrapper); wrapper.append(label);
  assert.equal(findCard(label), inner);
  inner.remove();
  assert.equal(findCard(label), inner);
});
