test("Retry only after rejection and stop at success or the limit", async () => {
  let firstReject, secondResolve;
  const first = new Promise((resolve, reject) => {
    firstReject = reject;
  });
  const second = new Promise((resolve) => {
    secondResolve = resolve;
  });
  let calls = 0;
  const pending = retryCue(() => {
    calls++;
    return calls === 1 ? first : second;
  }, 3);
  pending.catch(() => {});
  try {
    for (let i = 0; i < 8; i++) await Promise.resolve();
    assert.equal(calls, 1, "Do not retry a pending attempt");
    firstReject(new Error("first failure"));
    for (let i = 0; i < 8; i++) await Promise.resolve();
    assert.equal(calls, 2, "Catch rejection and start the next attempt");
    const value = { cue: "accepted" };
    secondResolve(value);
    assert.equal(await pending, value);
    assert.equal(calls, 2, "Stop after success");
  } finally {
    firstReject(new Error("cleanup"));
    secondResolve(null);
    await pending.catch(() => {});
  }
  for (const limit of [1, 3]) {
    let failures = 0;
    const error = new Error("last error");
    let caught;
    try {
      await retryCue(async () => {
        failures++;
        throw error;
      }, limit);
    } catch (reason) {
      caught = reason;
    }
    assert.equal(failures, limit);
    assert.equal(caught, error, "Preserve the final rejection reason");
  }
});
