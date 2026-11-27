test("Address has a meaningful line break", () => {
  const p=document.querySelector("body p"); const br=p?.querySelector("br"); assert.exists(br,"Add `br` inside the address"); const a=document.createRange();a.selectNodeContents(p);a.setEndBefore(br);const b=document.createRange();b.selectNodeContents(p);b.setStartAfter(br);assert.equal(a.toString().trim(),"Library desk");assert.equal(b.toString().trim(),"First floor");
});

test("Thematic break separates paragraphs", () => {
  const el = document.querySelector("body hr");
  assert.exists(el, "Add an `<hr>` between the two paragraphs to separate location information from opening hours.");
  assert.equal(el.previousElementSibling?.tagName === "P" && el.nextElementSibling?.tagName === "P", true, "Add an `<hr>` between the two paragraphs to separate location information from opening hours.");
});
