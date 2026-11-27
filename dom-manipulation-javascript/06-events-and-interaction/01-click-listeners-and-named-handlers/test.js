test("Registers a response on the button without running it during setup", () => {
  const status = document.querySelector("#status"), before = status.textContent;
  try {
    assert.equal(status.textContent, "Not checked", "Do not call `showStatus` during registration");
    document.querySelector("h1").click();
    assert.equal(status.textContent, "Not checked", "Listen only on the button");
    for (const text of ["Waiting", "Try again", ""]) {
      status.textContent = text;
      document.querySelector("#check").click();
      assert.equal(status.textContent, "Trail is open", "Respond on every activation");
    }
  } finally { status.textContent = before; }
});
