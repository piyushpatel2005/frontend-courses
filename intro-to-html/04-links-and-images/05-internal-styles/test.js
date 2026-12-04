test("a head style block sets both paragraphs to 18px", () => {
  const paragraphs = Array.from(document.querySelectorAll("body p"));
  assert.equal(paragraphs.length, 2, "Keep the two supplied paragraphs");
  const blocks = Array.from(
    document.querySelectorAll("head style:not([data-intercourses])"),
  );
  const rule = blocks
    .flatMap((block) => Array.from(block.sheet?.cssRules || []))
    .find((rule) => rule.selectorText?.trim() === "p");
  assert.exists(
    rule,
    "Keep the existing `p` rule in the head's `<style>` block",
  );
  assert.equal(
    rule.style.getPropertyValue("font-size"),
    "18px",
    "Change the existing `p` rule's `font-size` to `18px`",
  );
  paragraphs.forEach((paragraph) => {
    assert.equal(
      getComputedStyle(paragraph).fontSize,
      "18px",
      "Make sure the rule applies to both paragraphs",
    );
  });
});
