---
title: "Abbreviations and inline code"
slug: "abbreviations-and-inline-code"
order: 10
language: "html"
lesson_type: "coding"
summary: "Expand an abbreviation and identify a command as code."
seo_title: "Abbreviations and inline code | Introduction to HTML"
seo_description: "Expand an abbreviation and identify a command as code."
seo_keywords: ["HTML", "abbreviations and inline code", "HTML practice"]
runtime: "srcdoc"
---

The same inline pattern can identify an abbreviation or a code fragment. An `<abbr>` element is used to explain an abbreviation and can carry a `title` attribute containing the full term.

```html
<p>Estimated time of arrival (<abbr title="Estimated time of arrival">ETA</abbr>) is shown below.</p>
```

The `<code>` tag marks computer code without running it. For a multiline sample where spaces and line breaks matter, place `code` inside the `<pre>` (preformatted) tag.

```html
<p>The command <code>pwd</code> shows the current folder.</p>
<pre>
    <code>
        const greeting = "Hello";
        console.log(greeting)
    </code>
</pre>
```

## Exercise

Edit `index.html`. The visible expansion and surrounding sentences are supplied.

1. Wrap `FAQ` in `abbr` tag with title attribute `title="Frequently asked questions"`.
2. In the second paragraph, wrap the command `ls` in `code` tag.

**Run** to inspect the text and **Submit** to check the markup. 