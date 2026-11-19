test("Render the items array inside each JSON response", async () => {
  await window.initialDashboardLoad;
  const original = window.dashboardFetch;
  const nodes = [...list.childNodes], message = status.textContent, hidden = retry.hidden;
  try {
    window.dashboardFetch = async () => new Response(JSON.stringify({ items: [
      { title: "<b>New title</b>", venue: "West entrance" },
      { title: "Second", venue: "Hall" }
    ] }));
    await loadEntries();
    assert.equal(list.children.length, 2);
    assert.equal(list.children[0].querySelector("strong").textContent, "<b>New title</b>");
    assert.equal(list.querySelector("b"), null);
    assert.includes(list.children[0].textContent, "West entrance");
    window.dashboardFetch = async () => new Response('{"items":[]}');
    await loadEntries();
    assert.equal(list.children.length, 0);
    assert.equal(status.textContent, "No matching entries.");
  } finally { window.dashboardFetch = original; list.replaceChildren(...nodes); status.textContent = message; retry.hidden = hidden; }
});
