const text = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
function checkRow(row, values, tags) {
  assert.exists(row, "Keep this row inside the supplied cafe hours table");
  const cells = [...row.cells];
  assert.equal(cells.length, values.length, "Use one cell for each column");
  values.forEach((value, i) => {
    assert.equal(text(cells[i]), value, "Keep the requested value in its column");
    assert.equal(cells[i].tagName, tags[i], "Use the requested cell type");
    assert.equal(cells[i].colSpan, 1, "Keep each cell in one column");
    assert.equal(cells[i].rowSpan, 1, "Keep each cell in one row");
  });
}
test("Saturday row has its closing time cell", () => {
  checkRow(document.querySelector("body > table > tbody")?.rows[0], ["Saturday", "8:00 AM", "4:00 PM"], ["TD", "TD", "TD"]);
});
test("Sunday entry is a separate three-cell row", () => {
  const body = document.querySelector("body > table > tbody");
  assert.equal(body?.rows.length, 2, "Keep Saturday followed by one Sunday row");
  checkRow(body.rows[1], ["Sunday", "9:00 AM", "3:00 PM"], ["TD", "TD", "TD"]);
});
