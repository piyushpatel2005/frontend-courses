test("card wrapper", () => {
  assert.exists(
    document.querySelector("body > div.card"),
    "Create an outer `div.card` in the `body`",
  );
});

test("contributor name", () => {
  const name = document.querySelector(".card h1");
  assert.exists(name, "Add an `h1` inside the card");
  assert.notEqual(name.textContent.trim(), "", "Give the contributor a name");
});

test("contributor role", () => {
  const role = document.querySelector(".card p");
  assert.exists(role, "Add a role paragraph inside the card");
  assert.notEqual(role.textContent.trim(), "", "Give the contributor a role");
});

test("profile portrait", () => {
  const img = document.querySelector(".card img");
  assert.exists(img, "Add a profile image inside the card");
  assert.notEqual(
    (img.getAttribute("src") || "").trim(),
    "",
    "Give the image a source",
  );
  assert.notEqual(
    (img.getAttribute("alt") || "").trim(),
    "",
    "Describe the portrait in `alt` text",
  );
});

test("contact list", () => {
  const contact = document.querySelector(".card div.contact");
  assert.exists(contact, "Nest a `div.contact` in the card");
  const items = Array.from(contact.querySelectorAll("ul > li"));
  assert.equal(
    items.length >= 2,
    true,
    "Add Email and Phone contact list items",
  );
  assert.equal(
    [/email/i, /phone/i].every((pattern) =>
      items.some((li) => pattern.test(li.textContent)),
    ),
    true,
    "Include Email and Phone contact details",
  );
});

test("contact labels and values", () => {
  const items = Array.from(document.querySelectorAll(".card .contact ul > li"));
  for (const name of ["Email", "Phone"]) {
    const pattern = new RegExp(`^${name}\\s*:?$`, "i");
    const labeled = items.some((item) => {
      const copy = item.cloneNode(true);
      const label = copy.firstElementChild;
      if (
        label?.localName !== "span" ||
        !pattern.test(label.textContent.trim())
      ) {
        return false;
      }
      label.remove();
      return copy.textContent.trim() !== "";
    });
    assert.equal(
      labeled,
      true,
      `Wrap only the ${name} label in a leading span and put its value after it`,
    );
  }
});
