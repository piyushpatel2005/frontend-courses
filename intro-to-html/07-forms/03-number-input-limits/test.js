test("Quantity uses a number input", () => {
  const el = document.querySelector("input#quantity");
  assert.exists(el, "Change its `type` from `text` to `number`.");
  assert.equal(el.type === "number", true, "Change its `type` from `text` to `number`.");
});

test("Quantity has the requested bounds", () => {
  const el=document.querySelector("input#quantity");assert.exists(el);assert.equal(el.min,"1");assert.equal(el.max,"10");assert.equal(el.step,"1");const before=el.value;try{el.value="0";assert.equal(el.validity.rangeUnderflow,true);el.value="11";assert.equal(el.validity.rangeOverflow,true);el.value="2.5";assert.equal(el.validity.stepMismatch,true);el.value="2";assert.equal(el.checkValidity(),true);}finally{el.value=before;}
});
