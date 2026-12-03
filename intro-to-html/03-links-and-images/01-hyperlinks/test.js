test("nav has a Wikipedia link", () => {
  const link = document.querySelector('nav a[href="https://www.wikipedia.org"]');
  assert.exists(link, "Add the Wikipedia link inside `<nav>`");
  assert.notEqual(link.textContent.trim(), "", "Give the link readable text");
});

test("external nav link safely opens a new tab", () => {
  const link = document.querySelector('nav a[href="https://www.wikipedia.org"]');
  assert.exists(link, "Add the external `nav` link first");
  assert.equal(link.target, "_blank", 'Set `target="_blank"` on the external link');
});

test("nav has an anchor link to #about", () => {
  const link = document.querySelector('nav a[href="#about"]');
  assert.exists(link, "Add a `#about` link inside `<nav>`");
  assert.notEqual(link.textContent.trim(), "", "Give the about link readable text");
});
