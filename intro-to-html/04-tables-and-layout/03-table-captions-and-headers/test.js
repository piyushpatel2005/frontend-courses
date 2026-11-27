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
test("Caption names the schedule", () => {
  const table = document.querySelector("body > table");
  assert.equal(table?.firstElementChild?.tagName, "CAPTION", "Put the `caption` first in the `table`");
  assert.equal(table.querySelectorAll(":scope > caption").length, 1, "Use one `caption`");
  assert.equal(text(table.caption), "Two-day repair schedule", "Name this schedule");
});
test("Column headers label time, day, and station", () => {
  const row = document.querySelector("body > table")?.rows[0];
  checkRow(row, ["Time", "Day", "Station"], ["TH", "TH", "TH"]);
  [...row.cells].forEach(cell => assert.equal(cell.getAttribute("scope"), "col", "Label each column with `scope=col`"));
});
test("Time headers label the two schedule rows", () => {
  const rows = document.querySelector("body > table")?.rows;
  checkRow(rows?.[1], ["10:00", "Saturday", "Bike repair"], ["TH", "TD", "TD"]);
  checkRow(rows?.[2], ["11:00", "Sunday", "Book mending"], ["TH", "TD", "TD"]);
  [rows[1], rows[2]].forEach(row => assert.equal(row.cells[0].getAttribute("scope"), "row", "Label each time-based row with `scope=row`"));
});
