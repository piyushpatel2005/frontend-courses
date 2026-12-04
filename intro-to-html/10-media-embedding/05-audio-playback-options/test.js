test("Audio does not request autoplay", () => {
  const a = document.querySelector("audio");
  assert.equal(Boolean(a && !a.hasAttribute("autoplay")), true);
});
test("Audio requests no preloading", () => {
  assert.equal(document.querySelector("audio")?.getAttribute("preload"), "none");
});
test("Audio repeats after starting", () => {
  assert.equal(document.querySelector("audio")?.hasAttribute("loop"), true);
});
