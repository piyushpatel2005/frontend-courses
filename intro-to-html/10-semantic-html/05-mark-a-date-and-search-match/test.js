test("event date is machine-readable", () => {
  const p = document.querySelector("main > p:first-of-type");
  const time = p?.querySelector("time");
  assert.exists(time, "Wrap the date in the first paragraph with `<time>`");
  assert.equal(time.getAttribute("datetime"), "2027-05-08", "Use `datetime=\"2027-05-08\"`");
  assert.equal(time.textContent.trim(), "May 8, 2027", "Keep the date readable in the page");
});
test("only the searched word is highlighted", () => {
  const p = document.querySelector("main > p:nth-of-type(2)");
  const marks = p?.querySelectorAll("mark") || [];
  assert.equal(marks.length, 1, "Use one `mark` around books in the result, not the query label");
  const mark = marks[0];
  const normalize = text => text.replace(/\s+/g, " ").trim();
  assert.equal(normalize(mark.textContent), "books", "Highlight only the word books");
  const before = document.createRange();
  before.selectNodeContents(p);
  before.setEndBefore(mark);
  const after = document.createRange();
  after.selectNodeContents(p);
  after.setStartAfter(mark);
  assert.equal(normalize(before.toString()), 'Result for “books”: Bring your favorite', "Leave the query label unchanged and `mark` books after Bring your favorite");
  assert.equal(normalize(after.toString()), "to share.", "Keep the rest of the result sentence after the highlighted word");
});
