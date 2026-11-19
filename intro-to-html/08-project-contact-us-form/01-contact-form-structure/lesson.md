---
title: "Contact Form Structure"
slug: "contact-form-structure"
order: 1
language: "html"
summary: "Build the core fields and structure for an accessible contact form."
seo_title: "Contact Form Structure | Introduction to HTML"
seo_description: "Create an HTML contact form with labeled required fields, a topic menu, and a submit button."
seo_keywords: ["HTML contact form", "HTML forms", "required fields", "form labels"]
validationRules: []
hints: ["Match each label’s `for` to its control’s unique `id`.", "Give submitted controls a `name`; use `required` for the name and email fields."]
lesson_type: "coding"
runtime: "srcdoc"
---

You have practiced the controls separately. Apply them to a sample community-hall contact page for room bookings, volunteering, and accessibility requests.

The starter in `index.html` supplies the Contact Us heading. Add a labeled form below it. The example `/contact` path has no receiving service here; this preview does not deliver messages to the hall.

## Build each field with its label

A label tells people and assistive technology what a control means. Connect it with matching `for` and `id` values; repeat that pattern for inputs, textareas, and selects. Placeholder text is only a hint inside a field: it can disappear as someone types and does not replace a label.

```html
<label for="workshop">Workshop</label>
<select id="workshop" name="workshop">
    <option value="clay">Clay modeling</option>
    <option value="print">Printmaking</option>
</select>
```

The browser can require an answer with `required`. Put the controls inside one `<form method="post">`. Each field also needs a non-empty `name`, which becomes its key in the submitted data. An `id` alone does not send an answer. POST puts data in the request body; a real site still needs HTTPS and a receiving service that validates the answers.

## Check your page

Edit `index.html`, Run to inspect each new field, then Submit to check your tasks. With Name empty, clicking Send Message should trigger the browser’s required-field prompt rather than send a request. Do not submit a completed form: `/contact` is only an example destination. If clicking a label does not focus its control, compare its `for` and `id` values.

## Exercise

Edit `index.html` below the supplied heading. Use sample values only.

1. Add a `<form method="post" action="/contact">` below the heading.
2. Inside it, add a required text input with `name="name"` and a visible Name label connected through `for` and a unique `id`.
3. Add a required email input with `name="email"` and a connected visible Email label.
4. Add a `<textarea name="message">` with a connected visible Message label.
5. Add a `<select name="topic">` with a connected visible Topic label and three options: Room booking (`booking`), Volunteering (`volunteering`), and Accessibility request (`accessibility`).
6. Add a submit button with visible action text inside the form.

The next lesson starts with this completed reference form. If you changed the wording, carry your version forward and keep its fields as you add reply preferences.
