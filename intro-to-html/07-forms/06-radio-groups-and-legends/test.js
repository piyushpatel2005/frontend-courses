test("Delivery group has a legend", () => {
  const el = document.querySelector("fieldset#delivery > legend:first-child");
  assert.exists(el, "Inside the empty delivery `fieldset`, add a first-child `<legend>` containing Delivery window.");
  assert.equal(el.textContent.replace(/\s+/g, " ").trim() === "Delivery window", true, "Inside the empty delivery `fieldset`, add a first-child `<legend>` containing Delivery window.");
});

test("Two delivery choices share a group", () => {
  const items=[...document.querySelectorAll("#delivery input[type=radio]")];assert.equal(items.length,2);assert.equal(items.every(i=>i.name==="window" && i.closest("label")?.textContent.trim()),true);assert.equal(items.map(i=>i.value).sort().join("|"),"afternoon|morning");const before=items.map(i=>i.checked);try{items[0].checked=true;items[1].checked=true;assert.equal(items[0].checked,false);}finally{items.forEach((i,n)=>i.checked=before[n]);}
});

test("One delivery choice is selected initially", () => {
  assert.equal(document.querySelectorAll("#delivery input[type=radio][checked]").length,1,"Mark exactly one radio `checked`");
});
