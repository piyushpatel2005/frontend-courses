test("Repeated activation keeps visibility and announcement in agreement", () => {
  const button=document.querySelector("#directions-toggle"), panel=document.querySelector("#directions");
  const hidden=panel.hidden, expanded=button.getAttribute("aria-expanded");
  try {
    panel.hidden=true;button.setAttribute("aria-expanded","false");
    for(const open of [true,false,true,false]) {
      button.click();
      assert.equal(panel.hidden,!open);
      assert.equal(button.getAttribute("aria-expanded"),String(open));
    }
  } finally {panel.hidden=hidden;button.setAttribute("aria-expanded",expanded);}
});
