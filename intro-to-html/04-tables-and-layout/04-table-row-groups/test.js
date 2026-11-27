const text = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
function checkRow(row, values, tags) {
  assert.exists(row, "Keep this row inside the supplied schedule table");
  const cells = [...row.cells];
  assert.equal(cells.length, values.length, "Use one cell for each column");
  values.forEach((value, i) => {
    assert.equal(text(cells[i]), value, "Keep the requested value in its column");
    assert.equal(cells[i].tagName, tags[i], "Use the requested cell type");
    assert.equal(cells[i].colSpan, 1, "Keep each cell in one column");
    assert.equal(cells[i].rowSpan, 1, "Keep each cell in one row");
  });
}
test("Header row is separate from schedule entries", () => {
  const table = document.querySelector("body > table"), head = table?.tHead;
  assert.exists(head, "Move the label row into `thead`");
  assert.equal(head.previousElementSibling?.tagName, "CAPTION", "Put `thead` after `caption`");
  assert.equal(head.nextElementSibling?.tagName, "TBODY", "Put `thead` before `tbody`");
  assert.equal(head.rows.length, 1, "Keep one header row");
  checkRow(head.rows[0], ["Time", "Day", "Station"], ["TH", "TH", "TH"]);
  [...head.rows[0].cells].forEach(cell => assert.equal(cell.getAttribute("scope"), "col", "Keep column scopes"));
  assert.equal(table.tBodies.length, 1, "Keep the existing body group");
  assert.equal(table.tBodies[0].rows.length, 2, "Keep only the two entries in `tbody`");
  checkRow(table.tBodies[0].rows[0], ["10:00", "Saturday", "Bike repair"], ["TH", "TD", "TD"]);
  checkRow(table.tBodies[0].rows[1], ["11:00", "Sunday", "Book mending"], ["TH", "TD", "TD"]);
});
test("Footer summarizes the two-day schedule", () => {
  const foot = document.querySelector("body > table > tfoot");
  assert.exists(foot, "Add `tfoot` after `tbody`");
  assert.equal(foot.previousElementSibling?.tagName, "TBODY", "Put the footer after the entries");
  assert.equal(foot.rows.length, 1, "Use one summary row");
  checkRow(foot.rows[0], ["Total", "2 days", "2 sessions"], ["TH", "TD", "TD"]);
  assert.equal(foot.rows[0].cells[0].getAttribute("scope"), "row", "Keep Total as the row label");
});
