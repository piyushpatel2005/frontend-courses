test("Set each supplied destination", () => {
  const link = document.createElement("a");
  link.textContent = "Guide";
  for (const address of ["#one", "https://example.org/two", "#one"]) {
    setDestination(link, address);
    assert.equal(link.getAttribute("href"), address);
    assert.equal(link.textContent, "Guide");
  }
  assert.equal(document.querySelector("#trail-link").getAttribute("href"), "https://example.org/trails");
});
test("Set each supplied accessible name", () => {
  const link = document.createElement("a");
  link.textContent = "Guide";
  for (const name of ["Read the guide", "Guide for visitors", "Read the guide"]) {
    setAccessibleName(link, name);
    assert.equal(link.getAttribute("aria-label"), name);
    assert.equal(link.textContent, "Guide");
  }
  assert.equal(document.querySelector("#trail-link").getAttribute("aria-label"), "Explore the local trail map");
});
