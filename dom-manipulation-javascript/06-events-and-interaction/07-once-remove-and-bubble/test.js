test("Disable removes the working named chime listener", () => {
  const button = document.querySelector("#chime"), count = document.querySelector("#chime-count");
  const before = [chimes, count.textContent];
  try {
    button.click(); button.click();
    assert.equal(count.textContent, "Chimes: " + (before[0] + 2), "Chime must work before removal");
    document.querySelector("#disable").click();
    button.click();
    document.querySelector("#disable").click();
    button.click();
    assert.equal(count.textContent, "Chimes: " + (before[0] + 2), "Remove the original listener, not a new function");
    assert.equal(button.disabled, false, "Remove the listener rather than disabling the control");
  } finally {
    chimes = before[0]; count.textContent = before[1];
    button.addEventListener("click", ring);
  }
});
