---
slug: intro-to-javascript
image: cover.svg
prerequisites:
  - course: intro-to-css
    note: "Recommended earlier step in the Front End Track; familiarity with styled HTML pages provides context for browser examples."
title: Introduction to JavaScript
description: "Learn JavaScript through small coding tasks: values, decisions, functions, data collections, local modules, and asynchronous programs."
summary: "Write and explain JavaScript programs before connecting them to the browser DOM."
seo_title: "Introduction to JavaScript: Beginner Programming"
seo_description: "Learn JavaScript step by step with Console-based exercises, local modules, and offline asynchronous examples, after HTML and CSS."
seo_keywords: [javascript, beginner programming, variables, functions, arrays, objects, promises]
language: javascript
level: Beginner
sort_order: 3
modules:
  - slug: introduction
    title: Introduction to JavaScript
    sort_order: 1
  - slug: variables-and-operators
    title: Variables and Operators
    sort_order: 2
  - slug: control-flow
    title: Control Flow
    sort_order: 3
  - slug: functions
    title: Functions
    sort_order: 4
  - slug: arrays
    title: Arrays
    sort_order: 5
  - slug: objects-and-built-ins
    title: Objects and Built-ins
    sort_order: 6
  - slug: modules-and-packages
    title: Modules and Packages
    sort_order: 7
  - slug: strings-and-regex
    title: Strings and Regular Expressions
    sort_order: 8
  - slug: functional-programming
    title: Functional Programming
    sort_order: 9
  - slug: oop
    title: Object-Oriented Programming
    sort_order: 10
  - slug: async-javascript
    title: Asynchronous JavaScript
    sort_order: 11
---

# JavaScript: from your first value to a working program

A total changes when you add an item. A booking is accepted only when a seat is available. A delivery update arrives after the rest of the program has started. These are the kinds of problems you will solve with JavaScript here.

You will start by printing a value, then learn to make decisions, repeat work, organize data, and handle results that arrive later. You can use the built-in editor without installing anything.

## Before you begin

This is the third course in HTML → CSS → JavaScript → vanilla DOM. You can already structure and style a page; you do not need previous programming experience. You start with one printed message in `script.js` and the Console. Page manipulation belongs in the following DOM course. You will not use a JavaScript framework.

## What you will learn

- Core language fundamentals: values, variables, operators, and control flow.
- Functions — how to define, call, and compose them.
- Arrays and objects — the two data structures you will use every day.
- Built-in helpers for strings, numbers, dates, and math.
- Local ES modules: exports, imports, and organizing files in the ESM File Explorer.
- Functional patterns: `map`, `filter`, `reduce`, and recursion.
- Object-oriented programming with ES6 classes and inheritance.
- Asynchronous JavaScript: callbacks, Promises, and `async`/`await`.

## Course outline

1. **Introduction** — run your first script and inspect values and types in the Console.
2. **Variables and Operators** — name values, update totals, convert text to numbers, and fix a calculation.
3. **Control Flow** — choose a path with conditions and repeat work with loops.
4. **Functions** — turn repeated steps into reusable jobs, then explore scope and closures.
5. **Arrays** — keep ordered collections, find entries, and transform lists.
6. **Objects and Built-ins** — name related facts and work with `Map`, `Set`, numbers, JSON, math, and dates.
7. **Modules and Packages** — share values between local files, build a shift card, and distinguish a package manifest from an actual install.
8. **Strings and Regular Expressions** — prepare messages and validate text patterns.
9. **Functional Programming** — pass functions as values and combine transformations into a pipeline.
10. **Object-Oriented Programming** — give objects behavior, then build classes with inheritance and private state.
11. **Asynchronous JavaScript** — understand delayed work, await Promises, combine independent results, and retry failures.

> Next, continue with **vanilla JavaScript DOM**: select native elements, respond to browser events, and connect the language to the HTML and CSS you already know. No framework is needed.


## How to work through the lessons

The opening lessons focus on JavaScript and its Console output rather than changing page elements.

- Read the explanation, then run the example and compare its output with the description.
- Try the suggested small change. Predict what will happen before you run it again.
- In an exercise, complete one numbered task at a time. Run your code to inspect the result, then Submit to check your work.
- Read an error from its first relevant line. Check the named variable, punctuation, and the value you passed before changing several things at once.
- Work through the modules in order. Later exercises reuse earlier ideas with different data; a new scenario is a chance to apply what you already know.

The Modules and Packages section uses the ESM File Explorer to run local imports. Its example `package.json` is read-only: the preview does not run npm installs, scripts, or Node.js. The asynchronous module uses an offline preview that captures delayed Console output. Its sample services do not contact real websites. Some of the later topics, such as closures and Promises, take more than one read; keep the example open while tracing what happens.

## Intentionally later

This beginner course includes the built-ins you will use regularly for application logic: arrays, objects, `Map`, `Set`, `Number`, `BigInt`, JSON, `Math`, and `Date`. `ArrayBuffer` is for low-level binary data and belongs in a later browser or data-processing course. `eval()` executes a string as code, so it is intentionally not taught as a tool for application code; write direct functions and data transformations instead.
