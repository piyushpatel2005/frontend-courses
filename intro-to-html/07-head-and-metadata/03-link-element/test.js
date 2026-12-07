test("head links to style.css", () => {
  const link = document.head.querySelector('link[rel="stylesheet"]');
  assert.exists(link, 'Add a `<link rel="stylesheet">` inside `<head>`.');
  assert.equal(
    ["style.css", "./style.css"].includes(link.getAttribute("href")),
    true,
    'Set `href="style.css"` on the stylesheet link.',
  );
});
