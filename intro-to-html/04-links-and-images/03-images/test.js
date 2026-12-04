function isHttpsUrl(value) {
  if (!/^https:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function isDogImage(img) {
  const src = (img.getAttribute("src") || "").trim();
  return src === "images/dog.jpg" || src === "./images/dog.jpg";
}

test("the first image uses the dog photo or an HTTPS source", () => {
  const first = document.querySelector("body img");
  assert.exists(first, "Add the first `<img>` element");
  const source = (first.getAttribute("src") || "").trim();
  assert.equal(
    isDogImage(first) || isHttpsUrl(source),
    true,
    "Use `images/dog.jpg` or a complete HTTPS URL for the first image",
  );
});

test("the second image uses an HTTPS source", () => {
  const second = document.querySelectorAll("body img")[1];
  assert.exists(second, "Add a second `<img>` after the first");
  const source = (second.getAttribute("src") || "").trim();
  assert.equal(
    isHttpsUrl(source),
    true,
    "Use a complete HTTPS URL for the second image",
  );
});

test("both images describe their content", () => {
  const images = document.querySelectorAll("body img");
  assert.equal(
    images.length >= 2,
    true,
    "Add both images before writing `alt` text",
  );
  Array.from(images)
    .slice(0, 2)
    .forEach((img) =>
      assert.notEqual(
        (img.getAttribute("alt") || "").trim(),
        "",
        "Give each image descriptive `alt` text",
      ),
    );
});

test("the first image links to a page", () => {
  const firstImage = document.querySelector("body img");
  const href = (firstImage?.closest("a")?.getAttribute("href") || "").trim();
  assert.equal(
    isHttpsUrl(href),
    true,
    "Wrap the first image in an `<a>` with a complete HTTPS `href`",
  );
});
