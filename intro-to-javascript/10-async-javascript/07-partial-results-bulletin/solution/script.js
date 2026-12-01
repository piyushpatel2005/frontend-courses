async function collectOutcomes(promises) {
  return Promise.allSettled(promises);
}

async function buildCueBulletin() {
  const desks = [
    Promise.resolve("sound"),
    Promise.resolve("lights"),
    Promise.reject(new Error("signage offline")),
  ];
  const outcomes = await collectOutcomes(desks);
  const ready = outcomes
    .filter((item) => item.status === "fulfilled")
    .map((item) => item.value);
  const missed = outcomes.length - ready.length;
  console.log(`Ready: ${ready.join(", ")} | missed: ${missed}`);
}
globalThis.initialBulletin = buildCueBulletin().catch((error) =>
  console.log(`Bulletin failed: ${error.message}`),
);
