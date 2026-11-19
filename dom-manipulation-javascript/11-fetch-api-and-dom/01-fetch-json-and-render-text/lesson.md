---
title: "Fetch JSON And Render Text"
slug: fetch-json-and-render-text
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Read an asynchronous JSON response and render untrusted text without interpreting HTML.
seo_title: 'JavaScript fetch JSON and safe DOM text | Beginner'
seo_description: Read an asynchronous JSON response and render untrusted text without interpreting HTML.
seo_keywords: fetch JSON JavaScript, response.json, textContent
hints:
  - "`response.json()` returns a Promise. Use `const notice = await response.json()` to get its object before reading `notice.title`."
---

Click Load notice to put a service-style title on the noticeboard. The title contains `<img>` characters on purpose: the page should print them, not create an image. This preview uses `mockFetch`, an explicitly named offline fixture. No request leaves the page.

## The async code you need here

A Promise represents a result that is not available yet. It starts pending, then either fulfills with a value or rejects with an error. Calling `fetch(url)` gives you a Promise, not the data itself.

Put `async` before a function so you can use `await` inside it. `await` pauses that function until a Promise settles; it does not freeze the page. If the Promise rejects, `await` throws an error. An async function also returns a Promise, so its caller can await completion.

A fulfilled fetch gives you a `Response` with a status and a body. `response.json()` reads that body and parses JSON text into a JavaScript value. It returns another Promise, so there are two waits:

```javascript
async function showNotice() {
  const response = await mockFetch("/api/notice");
  const notice = await response.json();
  document.querySelector("#notice").textContent =
    notice.title;
}
```

The mock constructs a real browser `Response` from a fixed object using `JSON.stringify`. You do not need to write a Promise constructor yet; the fixture supplies that machinery. In the exercise, you will await the response and use the resulting array.

![Two awaited results before literal DOM text](fetch-response-dom-flow.svg)

The final box shows the completed preview's literal title. The `<img>` characters do not create an image element.

The workshop planner already has its data in memory. An API (application programming interface) supplies data through a request to an endpoint, a URL handled by a service. A response has metadata such as status plus a body containing the data. Here you practice reading that body before changing the DOM.

Run the starter and click Load notice: the placeholder clears the message instead of showing the response title. The first wait and safe text assignment are supplied; replace the placeholder with the second wait.

## Your Tasks

1. In `script.js`, replace TODO 1 and the placeholder `notice` declaration inside `loadNotice()` with an awaited call to `response.json()`. Store the parsed object in `notice`; keep the supplied text assignment.


After the edit, clicking Load notice displays `<img> Community meeting` as text. No image should be created. Run again to restore the initial message.

## The network version

On a deployed page, the corresponding call is `await fetch("/api/notice")` when that same-origin endpoint exists. Check `response.ok` before reading its body: an HTTP 404 or 503 still fulfills with a Response, while a network failure rejects. The next demo adds the error handler.

For an API on another origin, the server must grant your page access through CORS (Cross-Origin Resource Sharing). This browser rule limits which cross-origin responses JavaScript can read; it is not something a query string can bypass. The offline mock does not test connectivity or CORS.

## Learn more

MDN's [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) explains requests, response bodies, and errors.
