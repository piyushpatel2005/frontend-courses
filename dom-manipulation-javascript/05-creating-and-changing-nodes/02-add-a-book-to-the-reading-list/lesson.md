---
title: "Add a book to the reading list"
slug: add-a-book-to-the-reading-list
order: 2
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Add a new book as a real list item using createElement, textContent and append.
seo_title: "Add a book to the reading list | JavaScript DOM"
seo_description: "Add a new book as a real list item using createElement, textContent and append."
seo_keywords:
- DOM append patterns
- JavaScript list item
- safe textContent
hints:
- 'Set `textContent` before returning the node; call `append` on the list.'
---

The library list already contains The Secret Garden. Your JavaScript will prepare a second book and then insert it. Leave the supplied HTML and CSS in place; edit `script.js`.

The supply lesson separated preparation from supplied insertion. Here you write both steps. `makeBook(title)` prepares the node; `return` hands it back to its caller without inserting it. The append task uses that returned node, so task 2 depends on task 1. Finish the helper before writing its insertion call.

The supplied `window.makeBook = makeBook` makes the helper available to the checks. Leave that line in place. It stores the function reference without calling the function.

## Your Tasks

1. Complete `makeBook(title)` so it returns a detached `li` whose `textContent` is the supplied title. A title such as `<em>River</em>` must remain plain text.
2. Append `makeBook("The Hobbit")` to `#books`, after The Secret Garden.

Run after each step. After step 1 the page still has one book, but Submit can check the returned element. After step 2, the preview should contain exactly two books in the requested order. Submit again to check insertion.
