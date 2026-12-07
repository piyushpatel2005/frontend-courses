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

The input with `type="email"` asks for an email address and similarly `type="password"` masks entered text and is good for password inputs. You could still use the `label` element to match the input's `id` to the label's `for` attribute.

Let's see an example of a labeled email input.

```html
<label for="email">Backup email</label>
<input type="email" id="email" name="email">
```

![Connect label with input using id](form-label-connection.svg)

In the example, clicking **Backup email** focuses the input field because `for="email"` matches `id="email"`. 

You could also add a `placeholder` attribute to the `input` form field. It is a short hint describing the expected value for the input. In the code editor, you can see the placeholder text inside the `input` field. It disappears as soon as you start typing in the `input` field.

To submit a form, you will use a button. A button has closing tags because its visible action text goes between them. You would include this button inside the `form` element with `type="submit"` to indicate that it is a submit button. 

```html
<form>
    <label for="email">Backup email</label>
    <input type="email" id="email" name="email">
    ... ...
    ... ...
    <button type="submit">Submit</button>
</form>
```

## Exercise

1. Add an email input with both `id="email"`, a placeholder text "Enter your email", and `name="email"`.
2. Add a password input with both `id="practice-password"`, a placeholder text "Enter your password", and `name="practice-password"`.
3. Add a `<button type="submit">` with non-empty action text inside the form. You can click on this button but it will not do anything because the form is not connected to a backend service.

**Run** and click each label to inspect the controls. Click **Submit** to verify your code.