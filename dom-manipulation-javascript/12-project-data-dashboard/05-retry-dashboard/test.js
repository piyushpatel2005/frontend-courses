test("Ignore an older response that completes after the current one", async () => {
  await window.initialDashboardLoad;
  const original = window.dashboardFetch, nodes = [...list.childNodes];
  const message = status.textContent, hidden = retry.hidden;
  const requests = [], work = [];
  window.dashboardFetch = (url, options) => new Promise(resolve => requests.push({ resolve, signal: options.signal }));
  try {
    work.push(loadEntries());
    work.push(loadEntries());
    assert.equal(requests.length, 2);
    requests[1].resolve(new Response('{"items":[{"title":"New","venue":"Hall"}]}'));
    await work[1];
    assert.equal(list.querySelector("strong").textContent, "New");
    requests[0].resolve(new Response('{"items":[{"title":"Old","venue":"Park"}]}'));
    await work[0];
    assert.equal(list.querySelector("strong").textContent, "New");
    assert.equal(status.textContent, "1 entries found.");
  } finally {
    requests.forEach(request => request.resolve(new Response('{"items":[]}')));
    await Promise.all(work);
    window.dashboardFetch = original;
    list.replaceChildren(...nodes); status.textContent = message; retry.hidden = hidden;
  }
});
