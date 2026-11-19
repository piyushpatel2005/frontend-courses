test("Abort the old lookup without canceling the new one", async () => {
  const original = window.mockFetch;
  const target = document.querySelector("#district"), status = document.querySelector("#district-status");
  const before = [target.textContent, status.textContent];
  const requests = [], work = [];
  window.mockFetch = (url, { signal }) => new Promise(resolve => requests.push({ url, signal, resolve }));
  try {
    work.push(lookUpDistrict("North"));
    work.push(lookUpDistrict("South"));
    assert.equal(requests.length, 2);
    assert.equal(requests[0].signal instanceof AbortSignal, true);
    assert.equal(requests[0].signal.aborted, true, "Cancel the previous lookup");
    assert.equal(requests[1].signal.aborted, false, "Keep the latest lookup active");
    requests[1].resolve(new Response('{"name":"South"}'));
    await work[1];
    assert.equal(target.textContent, "South");
    // This fixture deliberately ignores cancellation to exercise the supplied stale guard.
    requests[0].resolve(new Response('{"name":"North"}'));
    await work[0];
    assert.equal(target.textContent, "South");
    assert.equal(status.textContent, "District ready.");
  } finally {
    requests.forEach(request => request.resolve(new Response('{"name":"Cleanup"}')));
    await Promise.all(work);
    districtController?.abort();
    window.mockFetch = original;
    [target.textContent, status.textContent] = before;
  }
});
