test("Video uses the supplied poster", () => {
  assert.equal(document.querySelector("video")?.getAttribute("poster")?.startsWith("data:image/png;base64,"), true);
});
test("Track identifies captions", () => {
  assert.equal(document.querySelector("video > track")?.getAttribute("kind"), "captions");
});
test("Track identifies English in its menu", () => {
  const t = document.querySelector("video > track");
  assert.equal(t?.getAttribute("srclang"), "en");
  assert.equal(t?.getAttribute("label"), "English");
});
test("Track is the default choice", () => {
  assert.equal(document.querySelector("video > track")?.hasAttribute("default"), true);
});
test("Transcript link is outside the video", () => {
  const a = [...document.querySelectorAll('a[href="#tone-transcript"]')].find(a => !a.closest("video") && a.textContent.trim() === "Read the tone transcript");
  assert.exists(a);
  const t = document.getElementById("tone-transcript");
  assert.equal(Boolean(t?.querySelector("p")?.textContent.trim() && !t.closest("video")), true);
});
