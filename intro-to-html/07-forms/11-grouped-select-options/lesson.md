---
title: "Grouped Select Options"
slug: "grouped-select-options"
order: 11
language: "html"
lesson_type: "coding"
summary: "Name an option group without replacing the select label."
seo_title: "Grouped Select Options | Introduction to HTML"
seo_description: "Name an option group without replacing the select label."
seo_keywords: ["HTML", "grouped select options", "HTML practice"]
runtime: "srcdoc"
---

A longer select menu can group related choices. The supplied request menu separates booking topics from support topics. An `optgroup` label names a group, not a selectable answer.

```html
<label for="topic">Request topic</label>
<select id="topic" name="topic">
  <optgroup label="Bookings">
    <option value="room">Room booking</option>
  </optgroup>
</select>
```

![The request topic label names the select; group labels organize its options without becoming options.](select-option-groups.svg)

The diagram shows the completed menu: **Bookings** and **Support** are group headings, and the inset rows are selectable options. It omits the placeholder so the group structure is easier to see. The starter still needs the Support heading.

`<optgroup label="...">` groups related `<option>` children. Keep the `<label>` for the entire select: optgroup labels do not replace it. Each selectable option needs a useful value. The placeholder option above the groups is optional; it is not a group heading. Screen-reader announcements and menu styling vary by browser, so use visible, descriptive wording as well as the markup.

## Exercise

Both groups and their options are supplied in `index.html`. The second group is missing its name.

1. Give the second `<optgroup>` the label `Support`.

Run and open the menu to inspect both groups. Submit checks the group label; the select's own visible label remains separate.
