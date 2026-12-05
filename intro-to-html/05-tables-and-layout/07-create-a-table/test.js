function text(element) {
  return element.textContent.trim().replace(/\s+/g, " ");
}

function childrenOf(parent, tag) {
  return Array.from(parent?.children ?? []).filter(
    (child) => child.localName === tag,
  );
}

function marksTable() {
  return document.querySelector("body > div > table");
}

function checkUnmergedCells(cells) {
  cells.forEach((cell) => {
    assert.equal(cell.colSpan, 1, "Keep each cell in one column");
    assert.equal(cell.rowSpan, 1, "Keep each cell in one row");
  });
}

function checkMarksRow(row, name, marks) {
  assert.exists(row, `Add a row for ${name}`);
  assert.equal(row.cells.length, 4, `Use four cells in the ${name} row`);
  const cells = Array.from(row.cells);
  checkUnmergedCells(cells);
  const [label, ...values] = cells;
  assert.equal(label.localName, "th", `Use a header cell for ${name}`);
  assert.equal(label.scope, "row", 'Give the row header scope="row"');
  assert.equal(text(label), name, `Label the row ${name}`);
  values.forEach((cell, i) => {
    assert.equal(
      cell.localName,
      "td",
      "Use a data cell for each mark or total",
    );
    assert.equal(
      text(cell),
      marks[i],
      `Check the values and column order for ${name}`,
    );
  });
}

test("the table sits below the heading", () => {
  const table = marksTable();
  assert.exists(table, "Add a table inside the supplied div");
  assert.equal(
    table.previousElementSibling?.localName,
    "h1",
    "Place the table immediately below the heading",
  );
});

test("the caption names the table", () => {
  const caption = marksTable()?.firstElementChild;
  assert.equal(
    caption?.localName,
    "caption",
    "Make caption the first child of table",
  );
  assert.equal(
    text(caption),
    "Student Marks",
    "Use Student Marks as the caption",
  );
});

test("the head names all four columns", () => {
  const table = marksTable();
  const heads = childrenOf(table, "thead");
  assert.equal(heads.length, 1, "Add one thead directly inside the table");
  const head = heads[0];
  const preceding = head.previousElementSibling;
  assert.equal(
    !preceding || preceding.localName === "caption",
    true,
    "Put thead before the other row groups",
  );
  const rows = childrenOf(head, "tr");
  assert.equal(rows.length, 1, "Put one row inside thead");
  const cells = Array.from(rows[0].cells);
  const headings = ["Student", "Maths", "English", "Science"];
  assert.equal(cells.length, headings.length, "Add four column headers");
  checkUnmergedCells(cells);
  cells.forEach((cell, i) => {
    assert.equal(cell.localName, "th", "Use th for each column header");
    assert.equal(cell.scope, "col", 'Give each column header scope="col"');
    assert.equal(text(cell), headings[i], "Check the header names and order");
  });
});

test("Maya is the first student in the body", () => {
  const bodies = childrenOf(marksTable(), "tbody");
  assert.equal(bodies.length, 1, "Put the student rows in one tbody");
  const body = bodies[0];
  assert.equal(
    body.nextElementSibling?.localName !== "thead",
    true,
    "Put tbody after thead",
  );
  checkMarksRow(childrenOf(body, "tr")[0], "Maya", ["82", "91", "88"]);
});

test("Noah is the second student in the same body", () => {
  const [body] = childrenOf(marksTable(), "tbody");
  const rows = childrenOf(body, "tr");
  assert.equal(rows.length, 2, "Put exactly two student rows in tbody");
  checkMarksRow(rows[1], "Noah", ["86", "82", "87"]);
});

test("the footer lists the three subject totals", () => {
  const feet = childrenOf(marksTable(), "tfoot");
  assert.equal(feet.length, 1, "Put the totals inside one tfoot");
  const foot = feet[0];
  assert.equal(
    foot.nextElementSibling,
    null,
    "Place tfoot after the other table sections",
  );
  const rows = childrenOf(foot, "tr");
  assert.equal(rows.length, 1, "Put one totals row in tfoot");
  checkMarksRow(rows[0], "Total", ["168", "173", "175"]);
});
