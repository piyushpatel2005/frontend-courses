---
title: "Group Library Request Options"
slug: "group-library-request-options"
order: 12
language: "html"
lesson_type: "coding"
summary: "Organize an existing select into two labeled option groups."
seo_title: "Group Library Request Options | Introduction to HTML"
seo_description: "Practice grouping library request choices while keeping the select label and option values."
seo_keywords: ["HTML optgroup practice", "labeled options", "select accessibility"]
runtime: "srcdoc"
---

The library has one menu for requests. After naming a supplied group, put the four existing options into two labeled groups. The supplied label still names the whole menu; a group label explains only its own choices.

An option group wraps its options: `<optgroup label="Help"><option value="question">Ask a question</option></optgroup>`. Keep the existing label, select ID/name, and all four option labels and values. These are setup, not separately graded work.

## Exercise

1. Inside the existing select, add an `<optgroup label="Loans">` containing the Borrow and Renew options in that order.
2. Add a second `<optgroup label="Events">` containing the Book club and Reading class options in that order.

Run and open the menu. You should find two non-selectable group names and the same four selectable choices. Submit when the labels and values still match.
