---
title: "HTML entities: show a tag as text"
slug: "html-entities"
order: 11
language: "html"
lesson_type: "coding"
summary: "Use character references to display a tag as text and keep a number with its unit."
seo_title: "HTML entities and character references | Introduction to HTML"
seo_description: "Practice displaying literal HTML tags, ampersands, and non-breaking spaces."
seo_keywords: ["HTML entities", "character references", "non-breaking space"]
runtime: "srcdoc"
---

How would you show someone what to type for a line break? Try putting `<br>` inside `<code>`: the browser inserts a line break instead of showing the tag. The `<code>` element changes how text looks, not how HTML is parsed.

To print the angle brackets, use **character references**, often called HTML entities. A named reference starts with `&` and ends with `;`. Compare these two lines:

```html
<p>Type <code><br></code> here.</p>
<p>Type <code>&lt;br&gt;</code> here.</p>
```

The second line displays **Type** `<br>` **here.** The browser reads `&lt;` as the character `<` and `&gt;` as `>`; it does not parse those decoded characters a second time as a tag. To display an ampersand, write `&amp;`. To show the spelling `&lt;` itself, write `&amp;lt;` in the source.

Some references change behavior rather than appearance. In `250&nbsp;g`, the gap looks like a space, but the number and unit stay together when the line wraps. Use it for a pair that belongs together, not to indent a paragraph. References can also use numbers: `&copy;`, `&#169;`, and `&#xA9;` all display `©` (named, decimal, and hexadecimal).

## Exercise

Edit the two examples on the workshop card in `index.html`.

1. In the first paragraph, make the existing `code` element display the literal opening tag `<em>`. Right now the browser creates an empty emphasis element instead. Replace that inner element with character references.
2. In the second paragraph, replace the ordinary space between `12` and `cm` with a non-breaking space. Keep the number and unit unchanged.

Click **Run** to inspect the tag, then **Submit** to check both the visible text and the otherwise invisible space.
