test("Video offers native controls", () => {
  assert.equal(document.querySelector("video")?.hasAttribute("controls"), true);
});
test("Video reserves a 320 by 180 display", () => {
  const v = document.querySelector("video");
  assert.equal(v?.getAttribute("width"), "320");
  assert.equal(v?.getAttribute("height"), "180");
});
test("First source identifies MP4", () => {
  const v = document.querySelector("video:not([src])");
  const s = v?.querySelectorAll(":scope > source")[0];
  assert.equal(s?.getAttribute("type"), "video/mp4");
  assert.equal(s?.getAttribute("src")?.startsWith("data:video/mp4;base64,"), true);
});
test("Second source identifies WebM", () => {
  const v = document.querySelector("video:not([src])");
  const s = v?.querySelectorAll(":scope > source")[1];
  assert.equal(s?.getAttribute("type"), "video/webm");
  assert.equal(s?.getAttribute("src")?.startsWith("data:video/webm;base64,"), true);
});
