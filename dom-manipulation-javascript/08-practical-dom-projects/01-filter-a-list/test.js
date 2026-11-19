test("Filtering hides nonmatches and restores the same nodes", () => {
  const input=document.querySelector("#recipe-query"), list=document.querySelector("#recipes"), count=document.querySelector("#recipe-count"), items=[...list.children];
  const old=items.map(n=>n.hidden), value=input.value, text=count.textContent;
  try {
    for(const [term, expected] of [["  SOUP  ",[false,false,true]],["nothing",[true,true,true]],["tart",[true,true,false]],["   ",[false,false,false]]]) {
      input.value=term;input.dispatchEvent(new Event("input",{bubbles:true}));
      assert.equal(items.map(n=>n.hidden).join(),expected.join());
      assert.equal(items.every((n,i)=>n===list.children[i]),true,"Keep original nodes");
    }
  } finally {items.forEach((n,i)=>n.hidden=old[i]);input.value=value;count.textContent=text;}
});
