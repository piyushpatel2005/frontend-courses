test("Date has matching readable and machine values", () => {
  const el = document.querySelector("main p time");
  assert.exists(el, "Wrap only April 17, 2027 in `<time datetime=\"2027-04-17\">`.");
  assert.equal(el.getAttribute("datetime") === "2027-04-17" && el.textContent.replace(/\s+/g, " ").trim() === "April 17, 2027", true, "Wrap only April 17, 2027 in `<time datetime=\"2027-04-17\">`.");
});
