test("Email field", () => {
  const el = document.querySelector("form input#email");
  assert.exists(el, "Add an email input with both `id=\"email\"` and `name=\"email\"`.");
  assert.equal(el.type === "email" && el.name === "email" && el.labels.length > 0 && !el.disabled, true, "Add an email input with both `id=\"email\"` and `name=\"email\"`.");
});

test("Password field", () => {
  const el = document.querySelector("form input#practice-password");
  assert.exists(el, "Add a password input with both `id=\"practice-password\"` and `name=\"practice-password\"`.");
  assert.equal(el.type === "password" && el.name === "practice-password" && el.labels.length > 0 && !el.disabled, true, "Add a password input with both `id=\"practice-password\"` and `name=\"practice-password\"`.");
});

test("Submit action", () => {
  const el = document.querySelector("form button[type=\"submit\"]");
  assert.exists(el, "Add a `<button type=\"submit\">` with non-empty action text inside the form.");
  assert.equal(el.textContent.trim() !== "" && !el.disabled, true, "Add a `<button type=\"submit\">` with non-empty action text inside the form.");
});
