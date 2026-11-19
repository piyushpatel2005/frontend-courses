test("Encode one complete seed query", () => {
  for (const term of ["mint & lime", "a+b?c=#d", "café", "", "<b>Seed</b>"]) {
    const url = new URL(buildSeedURL(term), "https://preview.invalid");
    assert.equal(url.pathname, "/api/seeds");
    assert.equal(url.searchParams.get("q"), term);
    assert.equal([...url.searchParams].length, 1);
    assert.equal(url.hash, "");
  }
});
