// OFFLINE MOCK: a fetch-shaped function returning a real Response, not live data.
window.mockFetch = async function mockFetch(url) {
  if (url !== "/api/notice") throw new Error("Unknown mock endpoint");
  return new Response(JSON.stringify({ title: "<img> Community meeting" }), {
    status: 200, headers: { "Content-Type": "application/json" }
  });
};

async function loadNotice() {
  const response = await mockFetch("/api/notice");
  // TODO 1: Replace the placeholder by awaiting the JSON body.
  const notice = { title: "" };
  document.querySelector("#notice").textContent = notice.title;
}
document.querySelector("#load-notice").addEventListener("click", loadNotice);
