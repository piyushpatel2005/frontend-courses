test("Count available equipment through its public interface", () => {
  assert.equal(
    OUTPUT.trim(),
    "ready: 2\none loan: 1\nboth loaned: 0\nreturned: 1\nempty: 0",
  );
});
