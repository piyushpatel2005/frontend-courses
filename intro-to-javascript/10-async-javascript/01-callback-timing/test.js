test("Schedule one deferred callback with its label", async () => {
  const original = globalThis.setTimeout;
  const timers = [];
  const calls = [];
  try {
    globalThis.setTimeout = (fn, delay) => {
      timers.push({ fn, delay });
      return timers.length;
    };
    scheduleCue("window", (value) => calls.push(value));
    assert.equal(calls.length, 0, "The callback must not run synchronously");
    assert.equal(timers.length, 1, "Schedule one timer");
    assert.equal(timers[0].delay, 0);
    timers[0].fn();
    assert.equal(JSON.stringify(calls), '["window"]');
  } finally {
    globalThis.setTimeout = original;
  }
  const order = [];
  const finished = new Promise((resolve) => {
    scheduleCue("shelf", (value) => {
      order.push(value);
      resolve();
    });
  });
  order.push("registered");
  await finished;
  assert.equal(order.join("|"), "registered|shelf");
});
