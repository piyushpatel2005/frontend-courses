function checkContactLink(label, value, destination) {
  const rows = Array.from(document.querySelectorAll(".card .contact ul > li"));
  const row = rows.find(
    (item) => item.firstElementChild?.textContent.trim() === label,
  );
  assert.exists(row, `Keep the ${label} row in the contact list`);
  const heading = row.firstElementChild;
  assert.equal(
    heading.localName,
    "span",
    `Keep the ${label} label separate from its link`,
  );
  const link = heading.nextElementSibling;
  assert.equal(
    link?.localName,
    "a",
    `Wrap the value after ${label} in an anchor`,
  );
  assert.equal(
    link.textContent.trim(),
    value,
    "Use the existing contact value as the link text",
  );
  assert.equal(
    link.getAttribute("href"),
    destination,
    `Set the link's href to ${destination}`,
  );
  assert.equal(
    row.textContent.replace(/\s+/g, " ").trim().replace(/:\s*/, ": "),
    `${label} ${value}`,
    "Keep just the label and the linked value in this row",
  );
}

test("the displayed email address is a mailto link", () => {
  checkContactLink("Email:", "abc@example.com", "mailto:abc@example.com");
});

test("the displayed phone number is a tel link", () => {
  checkContactLink("Phone:", "+1 123-456-7890", "tel:+11234567890");
});
