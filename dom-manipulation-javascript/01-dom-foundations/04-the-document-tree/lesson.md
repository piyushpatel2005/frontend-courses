---
title: "The document tree"
slug: the-document-tree
order: 4
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Reach the body element through the browser's document object."
seo_title: "The document tree and document.body | JavaScript DOM"
seo_description: "Connect HTML nesting to the live DOM tree and return the page's body element in a JavaScript editor exercise."
seo_keywords:
  - JavaScript DOM tree
  - document.body
  - document.documentElement
hints:
  - "Return `document.body`, without quotation marks, from `getPageBody()`."
---

The last lesson changed a string property of `document`. The same object also gives you references to parts of the page. The browser turns HTML into the **Document Object Model (DOM)**: a tree of nodes that JavaScript can read and change.

## Follow the nesting

Open `index.html`. The `<html>` element contains `<head>` and `<body>`. The title is inside the head; `<main>` is inside the body. A node containing another node is its parent, and the contained node is its child. Elements, text, and comments are different kinds of node.

![A partial document tree](dom-tree.svg)

This is a selected part of the supplied page, including the title's text node. Other elements, comments, and whitespace nodes are omitted.

`document.documentElement` gives you the root `<html>` element. `document.body` gives you `<body>`. These are references to live elements, not strings containing their markup. In contrast, the familiar `document.title` gives you title text.

For example, a function can return the root element:

```javascript
function getPageRoot() {
  return document.documentElement;
}
```

Calling `getPageRoot()` returns that same element. You can store it in a variable or compare its identity with `===`, just as you can with an ordinary JavaScript object.

## Use the editor

This lesson's HTML and CSS are supplied. Edit only `script.js`. Run creates a fresh preview document and executes your script after its HTML is available. The supplied `console.log()` checks whether your function returns the body and prints a boolean in the course Console. It does not change the page's text.

The DOM is the browser's current tree, not an unchanged copy of the source file. Later scripts can change it; a new Run rebuilds this preview from the editor files.

## Your task

1. In `getPageBody()`, replace `return null` with a return of the current document's body element. Run to inspect the identity check, then Submit.
