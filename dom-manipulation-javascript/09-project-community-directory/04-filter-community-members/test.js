// Native focus/layout checks need a rendered document, not only parsed markup.
async function withPreviewLayout(check) {
  await new Promise(resolve => requestAnimationFrame(resolve));
  const list=document.querySelector("#members"),nodes=[...list.childNodes],cards=[...list.children],states=cards.map(c=>({hidden:c.hidden,classes:c.className})),search=document.querySelector("#member-search"),empty=document.querySelector("#empty-state");
  const fields=["#result-count","#detail-name","#detail-skill"].map(s=>document.querySelector(s)),texts=fields.map(f=>f.textContent),value=search.value,hidden=empty.hidden;
  try { return await check(); } finally {list.replaceChildren(...nodes);cards.forEach((c,i)=>{c.hidden=states[i].hidden;c.className=states[i].classes;});fields.forEach((f,i)=>f.textContent=texts[i]);search.value=value;empty.hidden=hidden;}
}
test("count is a polite live status", () => withPreviewLayout(() => {
  const count = document.querySelector("#result-count");
  assert.equal(count.getAttribute("role"), "status", "Announce the result count");
  assert.equal(count.getAttribute("aria-live"), "polite", "Use polite announcements");
}));
test("input filters names and skills without deleting cards", () => withPreviewLayout(() => {
  const search = document.querySelector("#member-search");
  const cards = [...document.querySelectorAll("#members li")];
  search.value = "  BIKE  ";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(cards.length, 3, "Keep the source cards");
  assert.equal(cards.filter((card) => !card.hidden).map((card) => card.dataset.name).join(), "Omar Reed", "Match skills regardless of case or spaces");
  search.value = "mina";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(cards.filter((card) => !card.hidden).map((card) => card.dataset.name).join(), "Mina Park", "Match names");
  search.value = "";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(cards.every((card) => !card.hidden && card.isConnected), true, "Clearing restores all cards");
}));
test("result count follows the visible cards", () => withPreviewLayout(() => {
  const search = document.querySelector("#member-search");
  const count = document.querySelector("#result-count");
  search.value = "nothing matches";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(/^0\b/.test(count.textContent), true, "Report zero matches");
  search.value = "bike";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(/^1\b/.test(count.textContent), true, "Report one matching member");
}));
test("empty state tracks zero results and recovery", () => withPreviewLayout(() => {
  const search = document.querySelector("#member-search");
  const empty = document.querySelector("#empty-state");
  search.value = "nothing matches";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(empty.hidden, false, "Reveal the empty state");
  search.value = "";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(empty.hidden, true, "Hide the empty state when results return");
}));
test("hidden selected card clears the selection and details", () => withPreviewLayout(() => {
  const selected = document.querySelector("#members li");
  const search = document.querySelector("#member-search");
  selected.classList.add("selected");
  document.querySelector("#detail-name").textContent = selected.dataset.name;
  document.querySelector("#detail-skill").textContent = selected.dataset.skill;
  search.value = "garden";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(selected.classList.contains("selected"), true, "Keep a selection that still matches");
  assert.equal(document.querySelector("#detail-name").textContent, selected.dataset.name);
  search.value = "bike";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  assert.equal(selected.hidden, true, "Hide the nonmatching selected card");
  assert.equal(selected.classList.contains("selected"), false, "Clear the hidden selection");
  assert.equal(document.querySelector("#detail-name").textContent, "Choose a member", "Clear the detail name");
  assert.equal(document.querySelector("#detail-skill").textContent, "Their skill will appear here.", "Clear the detail skill");
}));
