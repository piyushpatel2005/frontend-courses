// Native focus/layout checks need a rendered document, not only parsed markup.
async function withPreviewLayout(check) {
  await new Promise(resolve => requestAnimationFrame(resolve));
  return await check();
}
test("The named handler updates the hours when called", () => withPreviewLayout(() => {
  const hours = document.querySelector("#hours");
  const saved = hours.textContent;
  try {
    hours.textContent = "Not yet called";
    window.showHours();
    assert.equal(hours.textContent, "Open until 6 pm", "Update `#hours` inside `showHours`");
  } finally { hours.textContent = saved; }
}));
test("Button activation, not setup, updates the hours", () => withPreviewLayout(() => {
  const hours = document.querySelector("#hours");
  const saved = hours.textContent;
  try {
    assert.equal(hours.textContent, "Hours not checked", "Register without calling the handler");
    document.querySelector("h1").click();
    assert.equal(hours.textContent, "Hours not checked", "Listen on the button, not the whole page");
    document.querySelector("#hours-button").click();
    assert.equal(hours.textContent, "Open until 6 pm");
    hours.textContent = "Check again";
    document.querySelector("#hours-button").click();
    assert.equal(hours.textContent, "Open until 6 pm", "Keep the listener for later activations");
  } finally { hours.textContent = saved; }
}));
