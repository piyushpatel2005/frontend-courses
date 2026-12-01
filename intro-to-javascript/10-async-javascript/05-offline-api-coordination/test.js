test("Start both lookups and await both ordered results", async () => {
  await globalThis.initialSummary;
  const original = { getEvent, getActs, getSeats };
  const flush = async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  };
  let eventReady, actsReady, seatsReady, operation;
  const eventGate = new Promise((resolve) => {
    eventReady = resolve;
  });
  const actsGate = new Promise((resolve) => {
    actsReady = resolve;
  });
  const seatsGate = new Promise((resolve) => {
    seatsReady = resolve;
  });
  const calls = [];
  try {
    globalThis.getEvent = () => eventGate;
    globalThis.getActs = (id) => {
      calls.push(["acts", id]);
      return actsGate;
    };
    globalThis.getSeats = (id) => {
      calls.push(["seats", id]);
      return seatsGate;
    };
    let settled = false;
    operation = getRehearsalSummary();
    operation.then(() => {
      settled = true;
    });
    await flush();
    assert.equal(calls.length, 0, "Wait for the event ID");
    eventReady({ id: 42, title: "Concert" });
    await flush();
    assert.equal(
      JSON.stringify(calls),
      '[["acts",42],["seats",42]]',
      "Start both lookups before awaiting either",
    );
    seatsReady([1, 2, 3]);
    await flush();
    assert.equal(settled, false, "One result is not enough");
    actsReady(["Solo"]);
    const result = await operation;
    assert.equal(
      JSON.stringify(result),
      '{"title":"Concert","actCount":1,"seatCount":3}',
    );
    globalThis.getEvent = async () => ({ id: 8, title: "Empty" });
    globalThis.getActs = async () => [];
    globalThis.getSeats = async () => [];
    assert.equal((await getRehearsalSummary()).actCount, 0);
    globalThis.getActs = async () => {
      throw new Error("offline");
    };
    assert.equal((await getRehearsalSummary()).title, "Unavailable");
  } finally {
    eventReady({ id: 0, title: "Cleanup" });
    actsReady([]);
    seatsReady([]);
    if (operation) await operation.catch(() => {});
    Object.assign(globalThis, original);
  }
});
