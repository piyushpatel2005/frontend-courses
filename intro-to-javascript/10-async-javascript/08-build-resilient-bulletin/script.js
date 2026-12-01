function getFeed(name) {
  const feeds = {
    stage: "Stage ready",
    voting: "Votes counted",
    weather: "Clear skies",
  };
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (name === "press") reject(new Error("Press feed unavailable"));
      else if (Object.prototype.hasOwnProperty.call(feeds, name))
        resolve(feeds[name]);
      else reject(new Error("Unknown feed"));
    }, 1),
  );
}
globalThis.getFeed = getFeed;
async function compileFeeds(names) {
  // TODO: Step 1 - start every feed and await all outcomes in results.
  const results = [];
  // TODO: Step 2 - collect fulfilled values in input order.
  const headlines = undefined;
  // TODO: Step 3 - collect rejected provider names in input order.
  const failed = undefined;
  return { headlines, failed };
}
globalThis.compileFeeds = compileFeeds;
async function reportFeeds() {
  // TODO: Step 4: Complete task 4 for reportFeeds().
  // Await a report and log the headline and failed provider names.
}
globalThis.reportFeeds = reportFeeds;
globalThis.initialFeeds = reportFeeds().catch((error) =>
  console.log(`Work incomplete: ${error.message}`),
);
