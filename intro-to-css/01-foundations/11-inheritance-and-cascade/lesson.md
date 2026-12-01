---
title: Inherited text color
slug: inheritance-and-cascade
order: 11
language: css
runtime: srcdoc
lesson_type: coding
summary: Let children share a parent color and restore inheritance explicitly.
seo_title: Inherited text color | Introduction to CSS
seo_description: Let children share a parent color and restore inheritance explicitly.
seo_keywords:
- CSS
- inherited text color
hints:
- '`inherit` is a keyword, not a quoted string.'
---

The cascade compares declarations for one element. **Inheritance** answers a different question: which values can a child take from its parent?

Text color normally inherits. If a paragraph has no color declaration of its own, it takes its parent's computed color. A declaration directly on the child wins over an inherited color even when the parent's selector is more specific. Backgrounds do not normally inherit. A transparent child simply lets the background behind it show through.

```css
.panel { color: navy; }
strong { color: inherit; }
```

The keyword `inherit` explicitly asks for the parent's value. In your starter, `strong` has its own red color. Change that to `inherit` at the second edit site. The heading and paragraph need no separate color declarations. After task 1 they should be dark green while the emphasized words remain red. After task 2 those words should match their paragraph.

Both steps can be checked independently: first establish the shared color, then let the emphasized words follow whichever color their paragraph has.

## Your Tasks

1. Set `color: #174a3a;` in the `section` rule in `style.css`.
2. Set `color: inherit;` in the `strong` rule to replace its supplied red color.

Use **Run** to inspect your change, then **Submit** to check it.
