test("Await the cue before transforming it and propagate rejection", async () => {
  const original = globalThis.waitForCue;
  let release;
  let operation;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const calls = [];
  try {
    globalThis.waitForCue = (ms, cue) => {
      calls.push([ms, cue]);
      return gate;
    };
    let settled = false;
    operation = readCue("input");
    const observed = Promise.resolve(operation).then((value) => {
      settled = true;
      return value;
    });
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(JSON.stringify(calls), '[[5,"input"]]');
    assert.equal(settled, false, "Wait for the fixture to fulfill");
    release("actual result");
    assert.equal(await observed, "ACTUAL RESULT");
  } finally {
    release("cleanup");
    await Promise.resolve(operation).catch(() => {});
    globalThis.waitForCue = original;
  }
  assert.equal(await readCue("doors open"), "DOORS OPEN");
  let reason;
  try {
    await readCue("");
  } catch (error) {
    reason = error.message;
  }
  assert.equal(reason, "Missing cue", "Do not turn rejection into fulfillment");
});
