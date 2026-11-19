test("Include a query only when the trimmed field is nonempty", async () => {
  await window.initialDashboardLoad;
  const before = search.value;
  try {
    for (const term of ["  River  ", "mint & lime", "a+b?#c", "  ", ""]) {
      search.value = term;
      const value = requestURL();
      const url = new URL(value, "https://preview.invalid");
      assert.equal(url.pathname, API_URL);
      if (term.trim()) {
        assert.equal(url.searchParams.get("q"), term.trim());
        assert.equal([...url.searchParams].length, 1);
      } else assert.equal(value, API_URL);
      assert.equal(url.hash, "");
    }
  } finally { search.value = before; }
});
