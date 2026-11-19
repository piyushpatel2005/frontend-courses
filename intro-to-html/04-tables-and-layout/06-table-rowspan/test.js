const text = el => (el?.textContent || "").replace(/\s+/g, " ").trim();
// Resolve actual table slots so spans are assessed as relationships, not markup strings.
function gridFor(section, width) {
  assert.exists(section, "Keep the schedule body group");
  const rows = [...section.rows], grid = rows.map(() => []);
  rows.forEach((row, y) => {
    let x = 0;
    [...row.cells].forEach(cell => {
      while (grid[y][x]) x++;
      const height = cell.rowSpan, span = cell.colSpan;
      assert.equal(height > 0 && y + height <= rows.length, true, "Do not span beyond the schedule rows");
      assert.equal(x + span <= width, true, "Do not add extra column slots");
      for (let dy = 0; dy < height; dy++) {
        for (let dx = 0; dx < span; dx++) {
          assert.equal(Boolean(grid[y + dy][x + dx]), false, "Spanning cells must not overlap");
          grid[y + dy][x + dx] = cell;
        }
      }
      x += span;
    });
    assert.equal(grid[y].length, width, "Fill exactly three column slots in every row");
    for (let x = 0; x < width; x++) assert.exists(grid[y][x], "Do not leave an empty table slot");
  });
  return grid;
}
test("Saturday is shared by two rows and Sunday starts a new day cell", () => {
  const body = document.querySelector("body > table > tbody");
  assert.equal(body?.rows.length, 3, "Keep all three schedule entries");
  const grid = gridFor(body, 3);
  const expected = [["10:00", "Saturday", "Bike repair"], ["11:00", "Saturday", "Book mending"], ["12:00", "Sunday", "Small appliances"]];
  grid.forEach((row, y) => row.forEach((cell, x) => {
    assert.equal(text(cell), expected[y][x], "Keep each value under the correct column");
    assert.equal(cell.tagName, x === 0 ? "TH" : "TD", "Keep time headers and data cells");
    if (x === 0) assert.equal(cell.getAttribute("scope"), "row", "Keep each time as a row header");
    assert.equal(cell.colSpan, 1, "This exercise shares rows, not columns");
  }));
  assert.equal(grid[0][1] === grid[1][1], true, "Use one shared Saturday cell");
  assert.equal(grid[0][1].rowSpan, 2, "Saturday covers exactly two rows");
  assert.equal(grid[2][1] !== grid[0][1], true, "Sunday must have its own day cell");
  assert.equal(body.rows[1].cells.length, 2, "Remove the repeated day cell without adding an empty placeholder");
});
