---
title: "Email and password inputs"
slug: "email-and-password-inputs"
order: 2
language: "html"
summary: "Add labeled email and password controls and a submit button."
seo_title: "Email and password inputs | Introduction to HTML"
seo_description: "Add labeled email and password controls and a submit button."
seo_keywords: ["HTML", "email and password inputs", "HTML practice"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

A label connection stays the same when the input type changes. `type="email"` asks for an email address; `type="password"` masks entered text. Masking is not encryption and does not make a practice page a secure login system.

```html
<label for="email">Backup email</label>
<input type="email" id="email" name="email">
```

![The label’s for value and the input’s id must match; name is a separate submission key.](form-label-connection.svg)

In the example, activating **Backup email** focuses the input because `for="email"` matches `id="email"`. The `name` is a separate submission key; it does not make the label connection. The diagram shows that completed connection, before you add the missing controls in the exercise.

A button has closing tags because its visible action text goes between them. Use `<button type="submit">Continue</button>` for a submit action. It belongs inside the form.

## Exercise

The form, name field, and two labels are supplied in `index.html`. Add the missing controls after their labels.

1. Add an email input with both `id="email"` and `name="email"`.
2. Add a password input with both `id="practice-password"` and `name="practice-password"`.
3. Add a `<button type="submit">` with non-empty action text inside the form.

Run and click each label to inspect the controls. Do not enter a real password or activate the form's submit action; there is no account service. Use the course's Submit control for grading.
