test("A blank submission identifies and focuses the invalid field", async () => {
  await new Promise(resolve => requestAnimationFrame(resolve));
  const input = document.querySelector("#attendee"), output = document.querySelector("#rsvp-status"), form = document.querySelector("#rsvp");
  const old = {value:input.value, invalid:input.getAttribute("aria-invalid"), text:output.textContent, focus:document.activeElement};
  try {
    for (const blank of ["", "   "]) {
      input.value = "Ada";
      form.dispatchEvent(new Event("submit", {bubbles:true, cancelable:true}));
      document.querySelector("button").focus();
      input.value = blank;
      form.dispatchEvent(new Event("submit", {bubbles:true, cancelable:true}));
      assert.equal(input.getAttribute("aria-invalid"), "true");
      assert.equal(document.activeElement, input);
    }
  } finally {
    input.value=old.value; output.textContent=old.text;
    if(old.invalid===null)input.removeAttribute("aria-invalid");else input.setAttribute("aria-invalid",old.invalid);
    old.focus?.focus();
  }
});
