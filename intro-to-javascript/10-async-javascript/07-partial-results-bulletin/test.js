test("Keep all ordered outcomes, including rejection", async () => {
  await globalThis.initialBulletin;
  let release, reject;
  const first = new Promise((resolve) => {
    release = resolve;
  });
  const second = new Promise((resolve, fail) => {
    reject = fail;
  });
  const error = new Error("late failure");
  let pending;
  try {
    pending = collectOutcomes([first, second]);
    let settled = false;
    Promise.resolve(pending).then(
      () => {
        settled = true;
      },
      () => {
        settled = true;
      },
    );
    reject(error);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    assert.equal(
      settled,
      false,
      "Wait for successes too, even after a rejection",
    );
    release("first input");
    const outcomes = await pending;
    assert.equal(outcomes.length, 2);
    assert.equal(outcomes[0].status, "fulfilled");
    assert.equal(outcomes[0].value, "first input");
    assert.equal(outcomes[1].status, "rejected");
    assert.equal(outcomes[1].reason, error);
    assert.equal((await collectOutcomes([])).length, 0);
    const successes = await collectOutcomes([
      Promise.resolve(0),
      Promise.resolve("ok"),
    ]);
    assert.equal(successes[0].value, 0);
    assert.equal(successes[1].value, "ok");
  } finally {
    release("cleanup");
    reject(error);
    await Promise.resolve(pending).catch(() => {});
  }
});
