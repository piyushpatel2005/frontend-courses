test("Selection moves to exactly the clicked card without losing other classes", () => {
  const cards=[...document.querySelectorAll("#tools li")], classes=cards.map(c=>c.className), name=document.querySelector("#tool-name"), note=document.querySelector("#loan-note"), saved=[name.textContent,note.textContent];
  try {
    cards.forEach(c=>c.classList.add("keep"));
    for(const index of [1,0,1,1]) {
      cards[index].querySelector("button").click();
      cards.forEach((c,i)=>{assert.equal(c.classList.contains("selected"),i===index);assert.equal(c.classList.contains("keep"),true);});
    }
  } finally {cards.forEach((c,i)=>c.className=classes[i]);name.textContent=saved[0];note.textContent=saved[1];}
});
