test("Reset reads the restored choice instead of the previous selection", async () => {
  const form=document.querySelector("#pickup-form"), select=document.querySelector("#window"), output=document.querySelector("#pickup-summary");
  const options=[...select.options], defaults=options.map(o=>o.defaultSelected), value=select.value, text=output.textContent;
  try {
    for(const target of ["Morning", "Evening", "Morning"]) {
      options.forEach(o=>o.defaultSelected=o.value===target);
      select.value=target==="Morning"?"Evening":"Morning";
      output.textContent=select.value;
      form.reset();
      await new Promise(resolve=>setTimeout(resolve,0));
      assert.equal(select.value,target,"Native reset restores the default");
      assert.equal(output.textContent,target,"Read after reset, not before it");
    }
  } finally {
    options.forEach((o,i)=>o.defaultSelected=defaults[i]); select.value=value; output.textContent=text;
  }
});
