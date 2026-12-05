---
title: "Link an Email Address and Phone Number"
slug: "visiting-card-actions"
order: 2
language: "html"
lesson_type: "coding"
runtime: "srcdoc"
summary: "Turn the email address and phone number on your visiting card into links."
seo_title: "Email and Phone Links | Introduction to HTML"
seo_description: "Use mailto and tel links to make existing contact details clickable."
seo_keywords: ["HTML links", "mailto", "tel", "visiting card"]
---

Your visiting card already displays an email address and phone number. You can use anchor tag (`a`) with `href` pointing to `mailto:` and `tel:` protocol to make the email address and phone number clickable. With `mailto:` protocol, you can open an email client and `tel:` protocol can be used to open a phone app. In this platform, you may not be able to open a mail client or phone app.

This is an example of `mailto:` and `tel:` protocol links.

```html
<a href="mailto:[EMAIL_ADDRESS]">[EMAIL_ADDRESS]</a>
<a href="tel:+121345667891">+1 213-456-6789</a>
```

## Exercise

1. Wrap `abc@example.com` in an `<a>` with `href="mailto:abc@example.com"`. Leave the `Email:` label outside the link.
2. Wrap `+1 123-456-7890` in an `<a>` with `href="tel:+11234567890"`. Leave the `Phone:` label outside the link.

Press **Run** to see the two values as links, then **Submit** to check your solution.
