---
title: "Resume Semantic Structure"
slug: "resume-semantic-structure"
order: 1
language: "html"
summary: "Build the semantic structure of a one-page resume using meaningful HTML sections."
seo_title: "Resume Semantic Structure | Introduction to HTML"
seo_description: "Practice building a resume with header, main, sections, skills, experience, and contact information in HTML."
seo_keywords: ["HTML resume", "semantic HTML", "HTML sections", "portfolio project", "beginner HTML"]
validationRules: []
hints: ["Put each section’s `<h2>` inside that `<section>`.", "Use `<ul>` and `<li>` for skills, because their sequence is not a procedure."]
lesson_type: "coding"
runtime: "srcdoc"
---

Build a sample resume with sections for a summary, skills, and experience. Use placeholder content to practice the structure; this is not a biography or a claim about a real applicant.

You have already used headings, lists, and semantic regions. This project combines them; the next lesson will extend this same document with links and a project image.

## Plan the sections

Put the sample name and role in the page header. Use one main region containing three sections, in this order: Professional Summary, Skills, and Work Experience. Each section needs an `<h2>` inside it so the heading and content stay together. Skills belong in an unordered list because they are items, not steps.

This abbreviated example shows the same pattern with different placeholder details:

```html
<header>
  <h1>Example applicant</h1>
  <p>Library Program Assistant</p>
</header>
<main>
  <section>
    <h2>Professional Summary</h2>
    <p>Plans reading programs for neighborhood families.</p>
  </section>
</main>
<footer>
  <p>example@example.com</p>
</footer>
```

Build the sample version in the empty document shell. Use `Sample Applicant`, `Volunteer Coordinator`, and `sample@example.com` for the identity details; write your own short summary, skills, and experience text. These are placeholders; do not enter private information.

## Exercise

1. Add one page-level `<header>` with `Sample Applicant` in an `<h1>` and `Volunteer Coordinator` in a paragraph beneath it.
2. Add one page-level `<main>` after the header.
3. Inside main, add a section headed `Professional Summary` with a paragraph about the sample role.
4. After that section, add a section headed `Skills`.
5. In the Skills section, add an unordered list with at least three different, nonempty skills.
6. After Skills, add a section headed `Work Experience` with a paragraph describing sample experience.
7. After main, add a page-level `<footer>` containing `sample@example.com`.

Edit `index.html`, Run to check the reading order, then Submit. Each completed task can pass before you finish the next. The first three sections should be Summary, Skills, and Work Experience; do not put a heading outside the section it labels.

The next starter carries forward a completed sample of this resume. If you prefer your own descriptions, copy them over before adding the new work.
