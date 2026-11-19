test("Update the status text", () => {
  const el = document.querySelector("#walk-status");
  const original = el.textContent;
  try {
    assert.equal(original, "Walk confirmed");
    for (const message of ["Delayed", "<strong>Ready</strong>", "Walk confirmed"]) {
      updateStatus(message);
      assert.equal(el.textContent, message);
      assert.equal(el.children.length, 0);
    }
  } finally { el.textContent = original; }
});

test("Update only the first detail", () => {
  const details = document.querySelectorAll(".detail");
  const original = details[0].textContent;
  try {
    assert.equal(original, "Meet at the bridge");
    for (const message of ["Meet at the gate", "", "Meet at the bridge"]) {
      updateMeeting(message);
      assert.equal(details[0].textContent, message);
      assert.equal(details[1].textContent, "Bring a small lantern.");
    }
  } finally { details[0].textContent = original; }
});
