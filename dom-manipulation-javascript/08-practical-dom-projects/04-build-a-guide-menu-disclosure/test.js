// Native focus/layout checks need a rendered document, not only parsed markup.
async function withPreviewLayout(check) {
  await new Promise(resolve => requestAnimationFrame(resolve));
  const toggle=document.querySelector("#menu-toggle"), menu=document.querySelector("#guide-menu"), hidden=menu.hidden, expanded=toggle.getAttribute("aria-expanded");
  try { return await check(); } finally { menu.hidden=hidden; toggle.setAttribute("aria-expanded",expanded); }
}
test("first activation opens and announces expanded state", () => withPreviewLayout(() => {
  const toggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#guide-menu");
  menu.hidden = true;
  toggle.setAttribute("aria-expanded", "false");
  toggle.click();
  assert.equal(menu.hidden, false, "Reveal the menu");
  assert.equal(toggle.getAttribute("aria-expanded"), "true", "Announce expanded state");
}));
test("second activation closes and announces collapsed state", () => withPreviewLayout(() => {
  const toggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#guide-menu");
  menu.hidden = false;
  toggle.setAttribute("aria-expanded", "true"); // Set up the open state without depending on another test.
  toggle.click();
  assert.equal(menu.hidden, true, "Hide the menu again");
  assert.equal(toggle.getAttribute("aria-expanded"), "false", "Announce collapsed state");
}));
