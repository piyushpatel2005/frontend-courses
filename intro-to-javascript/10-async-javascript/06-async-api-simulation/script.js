function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchUser() {
  await delay(5);
  return { id: 1, name: "Alex" };
}

async function fetchPosts(userId) {
  await delay(5);
  return [
    { id: 1, userId, title: "Post A" },
    { id: 2, userId, title: "Post B" },
    { id: 3, userId, title: "Post C" },
  ];
}

async function fetchNotifications(userId) {
  await delay(5);
  return [
    { id: 1, userId, read: false },
    { id: 2, userId, read: true },
    { id: 3, userId, read: false },
  ];
}

globalThis.fetchUser = fetchUser;
globalThis.fetchPosts = fetchPosts;
globalThis.fetchNotifications = fetchNotifications;

async function loadDashboard() {
  // TODO: Step 1 - await the user and store it in user.
  // TODO: Step 2 - await both lookups into posts and notifications.
  // TODO: Step 3 - return the activity summary.
  // TODO: Step 4 - wrap loading in try/catch and return the fallback on rejection.
}

globalThis.loadDashboard = loadDashboard;
async function reportDashboard() {
  // TODO: Step 5: Complete task 5 for reportDashboard().
  // Await the dashboard, then log its summary.
}
globalThis.reportDashboard = reportDashboard;
globalThis.initialDashboard = reportDashboard().catch((error) =>
  console.log(`Work incomplete: ${error.message}`),
);
