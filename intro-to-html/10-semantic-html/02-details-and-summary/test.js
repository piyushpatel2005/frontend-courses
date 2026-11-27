test("Two separate answers", () => {
  const items=[...document.querySelectorAll("details")];assert.equal(items.length,2,"Add two `details` elements");assert.equal(items.every(d=>!d.parentElement.closest("details") && d.querySelector(":scope > p")?.textContent.trim()),true,"Give each `details` its own paragraph");
});

test("Each answer has a summary", () => {
  const items=[...document.querySelectorAll("details")];assert.equal(items.length===2 && items.every(d=>d.firstElementChild?.tagName === "SUMMARY" && d.firstElementChild.textContent.trim()),true,"Put a non-empty `summary` first inside each `details`");
});

test("One answer starts open", () => {
  assert.equal(document.querySelectorAll("details[open]").length,1,"Add `open` to exactly one `details`");
});
