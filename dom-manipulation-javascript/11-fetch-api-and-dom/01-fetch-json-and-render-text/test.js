test("Await the JSON body before showing literal text", async () => {
  const fetchBefore = window.mockFetch;
  const target = document.querySelector("#notice");
  const textBefore = target.textContent;
  let release;
  let running;
  try {
    let requested = "";
    window.mockFetch = async url => {
      requested = url;
      return new Response(JSON.stringify({ title: "<b>First notice</b>" }), {
        headers: { "Content-Type": "application/json" }
      });
    };
    await loadNotice();
    assert.equal(requested, "/api/notice");
    assert.equal(target.textContent, "<b>First notice</b>");
    assert.equal(target.children.length, 0);
    const body = new Promise(resolve => { release = resolve; });
    let read = false;
    window.mockFetch = async () => ({ json() { read = true; return body; } });
    target.textContent = "Waiting";
    running = loadNotice();
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(read, true, "Read the body, not a fixed title");
    assert.equal(target.textContent, "Waiting", "Do not render before the body settles");
    release({ title: "Second notice" });
    await running;
    assert.equal(target.textContent, "Second notice");
  } finally {
    if (release) release({ title: "Cleanup" });
    if (running) await running;
    window.mockFetch = fetchBefore;
    target.textContent = textBefore;
  }
});
