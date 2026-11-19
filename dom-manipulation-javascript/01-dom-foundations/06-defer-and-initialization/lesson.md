---
title: "Defer And Initialization"
slug: defer-and-initialization
order: 6
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Place an external JavaScript file in the head with defer so it safely uses
  document.body.
seo_title: Load a script when the page is ready | Beginner JavaScript DOM
seo_description: Place an external JavaScript file in the head with defer so it safely
  uses document.body. Practice in a live JavaScript DOM preview.
seo_keywords:
- JavaScript DOM
- script defer
- external script
- DOM initialization
hints:
  - "Add the boolean `defer` attribute to the supplied `<script>` tag in `index.html`."
---

The earlier page placed its script at the end of the body, after the elements it needed. A script in the head needs a different arrangement: when the browser reaches that tag, it may not have created the body yet. At that point `document.body` is `null`, and assigning one of its properties fails.

## Let an external script wait

For an ordinary external script in a saved HTML page, add `defer`:

```html
<script src="script.js" defer></script>
```

The browser can fetch `script.js` while it continues parsing the HTML. It executes the deferred script after parsing finishes, when the body exists. This use of `defer` applies to an external script with `src`, not an inline script containing JavaScript text.

![Deferred external script order](deferred-script-order.svg)

## Read the workshop example

Open `index.html` and find the script tag in the head. In `script.js`, this assignment marks the body ready:

```javascript
document.body.dataset.ready = "yes";
```

The supplied CSS watches `data-ready="yes"` and reveals **Workshop open**. As in the language badge, `dataset.ready` supplies an HTML `data-ready` attribute for the CSS to read. Keep that script unchanged; today's edit is the loading attribute in HTML.

## What this preview can show

The course preview injects the edited JavaScript separately, after the page content. It does not fetch your editor's `script.js` through the external tag. Removing `defer` here therefore does **not** demonstrate the real loading-order problem.

The tag above is the setup to use when you save `index.html`, `style.css`, and `script.js` together as actual files. Submit checks the loading attribute on the supplied tag, not real external-file loading. The preview may already show **Workshop open** before your edit; that supplied DOM assignment is not the assessed task.

## Your task

1. In `index.html`, add `defer` to the supplied external script tag in the head, keeping its `id` and `src`. Leave the JavaScript and CSS unchanged.
