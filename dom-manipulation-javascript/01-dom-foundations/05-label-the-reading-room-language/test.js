test("Read the current page language", () => {
  const root = document.documentElement;
  const original = root.lang;
  try {
    for (const language of ["en", "es", "fr", "en"]) {
      root.lang = language;
      assert.equal(readPageLanguage(), language);
    }
  } finally {
    root.lang = original;
  }
});
