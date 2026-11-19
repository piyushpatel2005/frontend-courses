test("Video requests metadata", () => {
  assert.equal(document.querySelector("video")?.getAttribute("preload"), "metadata");
});
test("Video repeats", () => {
  assert.equal(document.querySelector("video")?.hasAttribute("loop"), true);
});
test("Video starts muted", () => {
  assert.equal(document.querySelector("video")?.hasAttribute("muted"), true);
});
test("Video requests inline playback", () => {
  assert.equal(document.querySelector("video")?.hasAttribute("playsinline"), true);
});
