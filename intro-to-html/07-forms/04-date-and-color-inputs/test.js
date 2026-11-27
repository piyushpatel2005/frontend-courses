test("Labeled date control", () => {
  const el = document.querySelector("form input#delivery-date");
  assert.exists(el, "Add a date input with `id=\"delivery-date\"` and `name=\"delivery-date\"` after the Delivery date label.");
  assert.equal(el.type === "date" && el.name === "delivery-date" && el.labels.length > 0, true, "Add a date input with `id=\"delivery-date\"` and `name=\"delivery-date\"` after the Delivery date label.");
});

test("Labeled color control", () => {
  const el = document.querySelector("form input#cover-color");
  assert.exists(el, "Add a color input with `id=\"cover-color\"`, `name=\"cover-color\"`, and `value=\"#224466\"` after the Cover color label.");
  assert.equal(el.type === "color" && el.name === "cover-color" && el.getAttribute("value") === "#224466" && el.labels.length > 0, true, "Add a color input with `id=\"cover-color\"`, `name=\"cover-color\"`, and `value=\"#224466\"` after the Cover color label.");
});
