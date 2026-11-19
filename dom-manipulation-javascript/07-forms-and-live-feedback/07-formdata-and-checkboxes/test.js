test("Every submission reads all current successful interest controls", () => {
  const form=document.querySelector("#seed-form"), input=document.querySelector("#visitor"), output=document.querySelector("#seed-status");
  const boxes=[...form.querySelectorAll('[name="interest"]')], saved=boxes.map(b=>({checked:b.checked,disabled:b.disabled,value:b.value}));
  const value=input.value, text=output.textContent;
  try {
    input.value="Ari";
    boxes[0].value="<Thyme>";
    for(const [checked, disabled, expected] of [[[true,true],[false,false],"<Thyme>, Marigold"],[[false,true],[false,false],"Marigold"],[[true,true],[false,true],"<Thyme>"],[[false,false],[false,false],"no seeds yet"]]) {
      boxes.forEach((b,i)=>{b.checked=checked[i];b.disabled=disabled[i];});
      form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
      assert.equal(output.textContent,`Ari requested ${expected}.`);
      assert.equal(output.children.length,0);
    }
  } finally { boxes.forEach((b,i)=>Object.assign(b,saved[i]));input.value=value;output.textContent=text; }
});
