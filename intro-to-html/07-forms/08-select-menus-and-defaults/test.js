test("Menu has three fixed choices", () => {
  const el = document.querySelector("form select#topic");
  assert.exists(el, "Add exactly three options, in order: General with value `general`, Booking with value `booking`, and Feedback with value `feedback`.");
  assert.equal(!el.multiple && [...el.options].map(o=>o.value+":"+o.textContent.replace(/\s+/g, " ").trim()).join("|") === "general:General|booking:Booking|feedback:Feedback", true, "Add exactly three options, in order: General with value `general`, Booking with value `booking`, and Feedback with value `feedback`.");
});

test("Feedback is the only authored default", () => {
  const options=[...document.querySelectorAll("select#topic option[selected]")];assert.equal(options.length,1);assert.equal(options[0].value,"feedback");
});
