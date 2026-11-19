---
title: "Workshop request form"
slug: "workshop-request-form"
order: 10
language: "html"
summary: "Combine a POST form, labeled email field, radio group, and submit action."
seo_title: "Workshop request form | Introduction to HTML"
seo_description: "Combine a POST form, labeled email field, radio group, and submit action."
seo_keywords: ["HTML", "workshop request form", "HTML practice"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

Combine the form patterns in a small workshop request: a practice destination, contact email, and one preferred session. `index.html` supplies the document shell only. This is a markup exercise with no receiving service. Use sample values, not personal details.

For a different form, an email action can sit inside a POST form:

```html
<form action="/sample-contact" method="post">
  <label for="reply">Reply address</label>
  <input type="email" id="reply" name="reply">
  <button type="submit">Send message</button>
</form>
```

The path illustrates a receiving endpoint; it is not hosted by this preview.

## Exercise

1. Add a form with `method="post"` and an illustrative action path such as `/workshop-request` or an HTTPS URL. There is no live endpoint in the preview.
2. Inside the form, add an email input with a non-empty `name`, unique `id`, and a visible label whose `for` matches it.
3. Inside the form, add at least two labeled radio inputs sharing a non-empty `name`, with distinct non-empty `value` attributes for the sessions. Put the choices inside a `<fieldset>` whose first element is a descriptive `<legend>`.
4. Add a submit button inside the form.

## Check your page

Click the email label and choose a session. The label should focus the field, and only one radio choice should stay selected.

Edit `index.html`, Run to try the labels and radio choices, then Submit to check the structure. Nothing here books a workshop; checking the markup does not contact a server.
