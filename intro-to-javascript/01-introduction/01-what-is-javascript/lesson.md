---
title: "JavaScript and Console output"
slug: what-is-javascript
order: 1
language: javascript
lesson_type: coding
runtime: pyodide
validationRules: []
hints:
  - 'Put your message between the quotes inside `console.log(...)`.'
  - 'Keep the parentheses and closing semicolon in `console.log("...");`.'
summary: "Meet JavaScript and print your first message in the Console."
seo_title: "JavaScript Basics: Print Console Output with console.log"
seo_description: "Connect JavaScript to your HTML and CSS knowledge, then use console.log to print a message."
seo_keywords: javascript, console.log, first javascript program, console output
---

You already know how to structure and style a page. JavaScript lets you describe what a program should do with the information on that page.

HTML describes content. CSS controls its appearance. JavaScript is a programming language: you write instructions that work with values. A program can calculate a total, choose a message, or respond to a click. This course starts with the language itself; the following vanilla DOM course connects it to page elements.

## Print a message

The **Console** is an output area for messages from your program. It is separate from the web page. In this course, Run executes the code in `script.js` and shows its output in the Console.

`console.log(...)` asks JavaScript to print a value. The parentheses hold the value to print. Text between matching quotes is a **string**. The quotes tell JavaScript where the text begins and ends; they are not part of the printed message. The semicolon ends this instruction, called a **statement**.

```javascript run
console.log("The program has started.");
```

Run prints `The program has started.` on one line. It does not add that sentence to the HTML page. Try replacing only the text inside the quotes with `Ready`. Run again: the new message replaces the previous run's output.

Keep the spelling and capital letters as shown: `console.log` is not the same name as `Console.log`. If Run reports an error, check the quotes and both parentheses before changing the message.

In a saved website, HTML can load a JavaScript file with `<script src="script.js"></script>`. The editor runs this file for you, so you do not need to add a script tag or write page-selection code here.

The Run button under an example runs that displayed code as written. To try a change, use Copy, replace the contents of `script.js` in the editor, and use the editor's Run button. When you finish experimenting, Reset restores the exercise starter. Do this before working on your task, because Reset discards your editor changes.

## Your task

The starter prints an empty string, `""`: text with no characters between its quotes. That produces a blank line rather than a greeting. The line starting with `//` is a **comment**, a note JavaScript ignores when it runs. Follow that note and edit the statement below it.

Replace only the text between the quotes, then Run to inspect the message. Submit checks the printed output.

1. In `script.js`, print `Hello, JavaScript!` with `console.log`.
