test("Write each supplied ready state", () => {
  const original = document.body.getAttribute("data-ready");
  try {
    for (const value of ["yes", "no", "yes", "no"]) {
      document.body.removeAttribute("data-ready");
      setReady(value);
      assert.equal(document.body.dataset.ready, value);
      assert.equal(document.body.matches('[data-ready="yes"]'), value === "yes");
    }
  } finally {
    if (original === null) document.body.removeAttribute("data-ready");
    else document.body.setAttribute("data-ready", original);
  }
});
