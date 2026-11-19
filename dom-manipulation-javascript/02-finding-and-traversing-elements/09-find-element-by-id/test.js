test("Find the exact id or return null", () => {
  for (const id of ["page-title", "status", "missing", "#status", "STATUS"]) {
    assert.equal(findById(id), document.getElementById(id));
  }
  const p = document.createElement("p");
  p.id = "audit.id";
  document.body.append(p);
  try { assert.equal(findById("audit.id"), p); }
  finally { p.remove(); }
  assert.equal(findById("audit.id"), null);
});
