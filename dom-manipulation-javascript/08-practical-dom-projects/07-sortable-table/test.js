test("Sorting moves the same whole rows in both directions", () => {
  const body=document.querySelector("#sessions"), heading=document.querySelector("#session-heading"), button=document.querySelector("#sort-sessions"), nodes=[...body.childNodes], rows=[...body.rows];
  const direction=heading.getAttribute("aria-sort"), title=rows[0].cells[0].textContent;
  try {
    rows[0].cells[0].textContent="Art";
    heading.setAttribute("aria-sort","none");
    const pairs=rows.map(row=>row.textContent);
    for(const order of [[rows[0],rows[1],rows[2]],[rows[2],rows[1],rows[0]],[rows[0],rows[1],rows[2]]]) {
      button.click();
      assert.equal([...body.rows].every((row,i)=>row===order[i]),true,"Move the original nodes into sorted order");
      rows.forEach((row,i)=>assert.equal(row.textContent,pairs[i],"Preserve both cells"));
    }
  } finally {rows[0].cells[0].textContent=title;body.replaceChildren(...nodes);heading.setAttribute("aria-sort",direction);}
});
