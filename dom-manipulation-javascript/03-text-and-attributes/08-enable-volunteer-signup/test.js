test("Explain the initial unchecked state", () => {
  assert.text(document.querySelector("#shift-status"), "Read the shift details first.");
});

test("Keep the button synchronized through repeated clicks", () => {
  const box = document.querySelector("#shift-agreement");
  const button = document.querySelector("#join-shift");
  const status = document.querySelector("#shift-status");
  const checked = box.checked, disabled = button.disabled, text = status.textContent;
  try {
    for (let i = 0; i < 4; i += 1) {
      box.click();
      assert.equal(button.disabled, !box.checked);
      assert.equal(button.hasAttribute("disabled"), !box.checked);
    }
  } finally {
    box.checked = checked; button.disabled = disabled; status.textContent = text;
  }
});

test("Keep the ready and unchecked messages aligned with button state", () => {
  const box = document.querySelector("#shift-agreement");
  const button = document.querySelector("#join-shift");
  const status = document.querySelector("#shift-status");
  const checked = box.checked, disabled = button.disabled, text = status.textContent;
  try {
    for (let i = 0; i < 4; i += 1) {
      box.click();
      // No grader insertion of the missing disabled assignment.
      assert.equal(button.disabled, !box.checked);
      assert.text(status, box.checked ? "Sign-up is ready." : "Read the shift details first.");
      assert.equal(status.children.length, 0);
    }
  } finally {
    box.checked = checked; button.disabled = disabled; status.textContent = text;
  }
});
