test("Display each caption as literal text", () => {
  const caption = document.querySelector("#caption");
  const original = caption.textContent;
  try {
    assert.equal(original, "A sketch of <clouds>");
    for (const text of ["<strong>Hello</strong>", "A & B", "  Space  ", "", "A sketch of <clouds>"]) {
      showCaption(text);
      assert.equal(caption.textContent, text);
      assert.equal(caption.children.length, 0);
    }
  } finally { caption.textContent = original; }
});
