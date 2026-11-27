test("Accent replaces the inline border color", () => {
  const notice = document.querySelector("#weather-notice");
  const before = notice.getAttribute("style");
  try {
    for (const color of ["red", "purple", "teal"]) {
      notice.style.borderColor = color;
      document.querySelector("#accent-notice").click();
      assert.equal(notice.style.borderColor !== "", true, "Write an inline value");
      assert.equal(getComputedStyle(notice).borderTopColor, "rgb(0, 128, 128)", "Set `teal`");
      assert.equal(notice.classList.contains("note"), true, "Preserve `note`");
    }
  } finally {
    if (before === null) notice.removeAttribute("style"); else notice.setAttribute("style", before);
  }
});
