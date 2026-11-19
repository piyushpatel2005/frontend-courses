// Native focus/layout checks need a rendered document, not only parsed markup.
async function withPreviewLayout(check) {
  await new Promise(resolve => requestAnimationFrame(resolve));
  const query=document.querySelector("#trail-query"), list=document.querySelector("#trails"), count=document.querySelector("#trail-count"), nodes=[...list.childNodes];
  const value=query.value, text=count.textContent, states=[...list.children].map(n=>[n,n.hidden]);
  try { return await check(); } finally { list.replaceChildren(...nodes); states.forEach(([n,hidden])=>n.hidden=hidden); query.value=value; count.textContent=text; }
}
test("typing filters case insensitively and clearing restores all", () => withPreviewLayout(() => {
  const query = document.querySelector("#trail-query");
  const items = [...document.querySelectorAll("#trails li")];
  query.value = "  RIVER  ";
  query.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(items.filter(item => !item.hidden).length, 2, "Both River trails should remain");
  assert.equal(items.find(item => item.textContent.includes("Forest")).hidden, true, "Hide Forest for a River query");
  query.value = "";
  query.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(items.every(item => !item.hidden && item.isConnected), true, "Clear search to restore the same connected nodes");
}));
test("live count follows zero and multiple matches", () => withPreviewLayout(() => {
  const query = document.querySelector("#trail-query");
  const count = document.querySelector("#trail-count");
  query.value = "unmapped";
  query.dispatchEvent(new Event("input", { bubbles: true }));
  assert.match(count.textContent, /^0\b/, "Show zero matches");
  query.value = "River";
  query.dispatchEvent(new Event("input", { bubbles: true }));
  assert.match(count.textContent, /^2\b/, "Show two matches");
}));
