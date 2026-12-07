test("walking-club title added", () => {
  const title = document.head.querySelector("title");
  assert.exists(title, "Add a `title` in `head`");
  assert.equal(/walking club/i.test(title.textContent), true, "Name the walking-club walk in the tab");
});

test("Viewport is set", () => {
  const tag = document.head.querySelector('meta[name="viewport"]');
  assert.exists(tag, "Add the `viewport` `meta` tag inside `head`");
  const parts = (tag.getAttribute('content') || '').toLowerCase().split(',').map(part => part.replace(/\s/g, ''));
  assert.equal(parts.includes('width=device-width') && parts.some(part => /^initial-scale=1(?:\.0+)?$/.test(part)), true, "Use device width and initial scale 1");
});
