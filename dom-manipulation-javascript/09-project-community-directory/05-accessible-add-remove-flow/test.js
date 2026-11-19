test("Removal returns focus to the seed field for original and new rows", async () => {
  await new Promise(resolve=>requestAnimationFrame(resolve));
  const list=document.querySelector("#seed-list"), input=document.querySelector("#seed-name"), output=document.querySelector("#seed-status"), form=document.querySelector("#seed-form"), nodes=[...list.childNodes];
  const value=input.value,text=output.textContent,focus=document.activeElement;
  try {
    input.value="Thyme";form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
    for(const row of [...list.children]) {
      const button=row.querySelector("button");button.focus();button.click();
      assert.equal(row.isConnected,false);
      assert.equal(document.activeElement,input,"Move focus off the removed control");
    }
  } finally {list.replaceChildren(...nodes);input.value=value;output.textContent=text;focus?.focus();}
});
