test("Audio offers native controls", () => {
  assert.equal(document.querySelector("audio")?.hasAttribute("controls"), true);
});
test("First audio source identifies MP3", () => {
  const s = document.querySelector("audio:not([src])")?.querySelectorAll(":scope > source")[0];
  assert.equal(s?.getAttribute("type"), "audio/mpeg");
  assert.equal(s?.getAttribute("src")?.startsWith("data:audio/mpeg;base64,"), true);
});
test("Second audio source identifies Ogg", () => {
  const s = document.querySelector("audio:not([src])")?.querySelectorAll(":scope > source")[1];
  assert.equal(s?.getAttribute("type"), "audio/ogg");
  assert.equal(s?.getAttribute("src")?.startsWith("data:audio/ogg;base64,"), true);
});
test("Transcript is linked outside audio", () => {
  const a = [...document.querySelectorAll('a[href="#tone-transcript"]')].find(a => !a.closest("audio") && a.textContent.trim() === "Read the tone transcript");
  assert.exists(a);
  assert.equal(Boolean(document.querySelector("#tone-transcript p")?.textContent.trim()), true);
});
