test("New tool labels use current trimmed input as literal text", () => {
  const form=document.querySelector("#tool-form"), input=document.querySelector("#tool-name"), list=document.querySelector("#tools"), status=document.querySelector("#tool-status");
  const nodes=[...list.childNodes], value=input.value, text=status.textContent, focus=document.activeElement;
  try {
    for(const name of ["Soldering iron","<img src=x>","Soldering iron"]) {
      input.value="  "+name+"  ";
      form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
      const label=list.lastElementChild.querySelector("span");
      assert.equal(label.textContent,name);
      assert.equal(label.children.length,0,"Do not parse the typed name");
    }
  } finally {list.replaceChildren(...nodes);input.value=value;status.textContent=text;focus?.focus();}
});
