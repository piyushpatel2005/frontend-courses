test("Keep disabled state synchronized through repeated checkbox clicks", () => {
  const checkbox = document.querySelector("#tour-consent");
  const button = document.querySelector("#reserve-tour");
  const initial = checkbox.checked;
  try {
    checkbox.checked = false;
    checkbox.dispatchEvent(new Event("change", { bubbles: true }));
    for (let i = 0; i < 4; i += 1) {
      checkbox.click();
      assert.equal(button.disabled, !checkbox.checked);
      assert.equal(button.hasAttribute("disabled"), !checkbox.checked);
      assert.text(document.querySelector("#booking-status"), checkbox.checked
        ? "Tour booking is ready." : "Agree to the tour instructions first.");
    }
  } finally {
    checkbox.checked = initial;
    checkbox.dispatchEvent(new Event("change", { bubbles: true }));
  }
});
