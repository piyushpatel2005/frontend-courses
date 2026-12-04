---
title: "Contact Form Actions"
slug: "contact-form-actions"
order: 2
language: "html"
summary: "Add interests, contact preferences, consent, and clear labels to a contact form."
seo_title: "Contact Form Actions | Introduction to HTML"
seo_description: "Add checkboxes, radio buttons, consent, and labels to an HTML contact form."
seo_keywords: ["HTML contact form", "HTML checkboxes", "radio buttons", "consent checkbox"]
validationRules: []
hints: ["Use checkboxes for independent choices and a shared `name` for radio choices.", "Leave the required consent checkbox without `checked`."]
lesson_type: "coding"
runtime: "srcdoc"
---

The contact form can now collect a message. Keep its supplied Name, Email, Topic, Message, and submit controls; they are earlier work, not new task credit.

In `index.html`, add interests, an optional phone number, one preferred reply method, and consent before the existing button. These choices help a future receiving service route the request; HTML alone will not process it.

## Add reply preferences

Checkboxes allow several independent answers. Add an optional phone field so a visitor who requests a call can supply a number; `type="tel"` offers a phone-friendly keyboard but does not check the number’s format. Radio buttons share one `name` when they represent a single decision.

```html
<fieldset>
    <legend>Preferred reply method</legend>
    <input type="radio" id="reply-email" name="reply-method" value="email" />
    <label for="reply-email">Email</label>
    <input type="radio" id="reply-phone" name="reply-method" value="phone" />
    <label for="reply-phone">Phone</label>
</fieldset>
```

Use a separate checkbox for consent and add `required` when it must be accepted before sending. Leave it unchecked so the visitor makes the choice. Every checkbox and radio needs visible label text, just like a text field. Give the choices non-empty `name` and `value` attributes; unchecked checkboxes are not included in submitted form data.

## Check your page

Run the form. You should be able to select several interests but only one reply method. Try to submit without consent: the browser should stop the request. If both reply options remain checked, make sure they use the same `name`. This HTML-only preview has no server to deliver messages or check that someone choosing a phone reply also supplied a number.

## Exercise

Edit `index.html` while keeping the supplied fields and submit button.

1. Add two optional interest checkboxes with visible connected labels, `name="interests"`, and values `booking` and `volunteering`.
2. Add an optional phone input (`type="tel"`) with a non-empty `name` and a visible connected label.
3. Add exactly two reply-method radios with visible connected labels, values `email` and `phone`, and the same non-empty `name`.
4. Add a separate required consent checkbox with `name="consent"`, `value="yes"`, and a visible label explaining agreement to be contacted. Leave it unchecked initially.
5. In the existing Topic select, group Room booking and Volunteering under `<optgroup label="Community">`, and Accessibility request under `<optgroup label="Support">`. Keep the Topic label and all original option labels and values.

Run to try the choices, then use the course's Submit control. Do not send the completed form: this preview does not deliver messages or store consent. The next module studies media in separate pages.
