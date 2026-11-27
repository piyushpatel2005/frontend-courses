test("Figure contains a described image", () => {
  const el = document.querySelector("figure > img");
  assert.exists(el, "Move the supplied image inside a `<figure>` and give it non-empty `alt` text describing the seedlings.");
  assert.equal(el.getAttribute("src")?.startsWith("data:image/svg+xml,") && Boolean(el.getAttribute("alt")?.trim()), true, "Move the supplied image inside a `<figure>` and give it non-empty `alt` text describing the seedlings.");
});

test("Caption belongs to the figure", () => {
  const f=document.querySelector("figure"),c=f?.querySelector(":scope > figcaption");assert.equal(Boolean(c?.textContent.trim() && (c===f.firstElementChild || c===f.lastElementChild)),true,"Add a non-empty `figcaption` first or last inside `figure`");
});
