test("Reject unsuccessful HTTP responses before reading JSON", async () => {
  const original = window.mockFetch;
  const list = document.querySelector("#record-list"), nodes = [...list.childNodes];
  const status = document.querySelector("#record-status"), message = status.textContent;
  try {
    for (const code of [404, 503]) {
      const response = new Response("not JSON", { status: code });
      window.mockFetch = async () => response;
      await loadRecords();
      assert.equal(status.textContent, `Could not load records: HTTP ${code}`);
      assert.equal(response.bodyUsed, false, "Reject the status before reading the body");
      assert.equal(list.children.length, 0);
    }
    window.mockFetch = async () => new Response('["<b>Recovered</b>"]');
    await loadRecords();
    assert.equal(list.textContent, "<b>Recovered</b>");
    assert.equal(list.querySelector("b"), null);
    window.mockFetch = async () => new Response("[]");
    await loadRecords();
    assert.equal(status.textContent, "No records found.");
    window.mockFetch = async () => { throw new TypeError("Offline"); };
    await loadRecords();
    assert.equal(status.textContent, "Could not load records: Offline");
  } finally { window.mockFetch = original; list.replaceChildren(...nodes); status.textContent = message; }
});
