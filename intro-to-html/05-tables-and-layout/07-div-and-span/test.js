const text = el => (el?.textContent || "").replace(/\s+/g, " ").trim();

test("Container groups the item", () => {
  const el = document.querySelector("body > div");
  assert.exists(el, "Wrap the supplied `<h2>` and `<p>` together in one `<div>` directly inside the `body`.");
  assert.equal(text(el.querySelector(":scope > h2")) === "Plant pot" && text(el.querySelector(":scope > p")) === "Suitable for a sunny windowsill.", true, "Wrap the supplied `<h2>` and `<p>` together in one `<div>` directly inside the `body`.");
});

test("Span marks only the selected word", () => {
  const el = document.querySelector("body div p span");
  assert.exists(el, "Inside that paragraph, wrap only sunny with `<span>`.");
  assert.equal(text(el) === "sunny", true, "Inside that paragraph, wrap only sunny with `<span>`.");
});
