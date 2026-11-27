test("Sharing title", () => {
  const el = document.querySelector("head meta[property=\"og:title\"]");
  assert.exists(el, "Add a `<meta property=\"og:title\">` in the `head` with `content=\"Walking routes\"`.");
  assert.equal(el.getAttribute("content") === "Walking routes", true, "Add a `<meta property=\"og:title\">` in the `head` with `content=\"Walking routes\"`.");
});

test("Sharing description", () => {
  const el = document.querySelector("head meta[property=\"og:description\"]");
  assert.exists(el, "Add a `<meta property=\"og:description\">` in the `head` with a non-empty content description of at least 20 characters.");
  assert.equal((el.getAttribute("content") || "").trim().length >= 20, true, "Add a `<meta property=\"og:description\">` in the `head` with a non-empty content description of at least 20 characters.");
});
