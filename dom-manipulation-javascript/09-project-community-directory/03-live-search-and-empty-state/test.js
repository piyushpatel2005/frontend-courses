test("The empty message follows zero results and recovery", () => {
  const input=document.querySelector("#route-query"), output=document.querySelector("#route-count"), empty=document.querySelector("#no-routes"), rows=[...document.querySelectorAll("#routes li")];
  const value=input.value,text=output.textContent,hidden=empty.hidden,states=rows.map(r=>r.hidden);
  try {
    for(const [query, expected] of [["nowhere",false],[" HILL ",true],["nowhere",false],["   ",true]]) {
      input.value=query;input.dispatchEvent(new Event("input",{bubbles:true}));
      assert.equal(empty.hidden,expected,"Show only for no matches, then hide on recovery");
    }
  } finally {input.value=value;output.textContent=text;empty.hidden=hidden;rows.forEach((r,i)=>r.hidden=states[i]);}
});
