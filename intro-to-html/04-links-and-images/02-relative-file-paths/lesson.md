---
title: "Relative File Paths"
slug: "relative-file-paths"
order: 2
language: "html"
lesson_type: "coding"
runtime: "srcdoc"
summary: "Write relative and root-relative link paths by reading the current page’s place in a small site."
seo_title: "Relative File Paths | Introduction to HTML"
seo_description: "Write relative and root-relative link paths by reading the current page’s place in a small site."
seo_keywords: ["HTML paths", "relative links", "root relative links", "HTML href"]
---

You want to build a Cafe business website. For this, you will have multiple webpages like below.
- `index.html` for your cafe's home page which will provide high level information
- `contact.html` where users can find ways to get in touch
- `events/` folder containing different event pages like  `schedule.html` and `visitor-info.html`

The cafe navigation used a full website address and a fragment. A site with several pages also needs links between differentfiles.

For example, Consider a library site with these file tree.

```text
library/
  index.html
  events/
    talks.html       ← current page
    booking.html
```

From `events/talks.html`, `booking.html` file is in `events` directory, while `../index.html` moves up to the library folder.

- For example, from `talks.html` if you want a sibling link to `booking.html`, you write as below.

```html
<a href="booking.html">Book a place</a>
```

- From `index.html` if you want to link to `talks.html` you write as below.

```html
<a href="events/talks.html">Talks</a>
```

- From `events/talks.html`, if you want to link to `index.html`, you would write like this.

```html
<a href="../index.html">Back to the library</a>
```

I hope this clarifies the relative paths. When you want to navigate to parent directory, you use `../` to refer to parent directory. If you want to naviate to parent of parent directory, you could use two `../` like `../../` and so on.


## Exercise

Your exercise uses a different site related to Cafe business and you will be editing only the `index.html` file. Other files are read-only and will not be editable as you can see with the lock icon in the file explorer.

```text
site/
  index.html
  about.html
  contact.html
  events/
    schedule.html
    visitor-info.html
```

The starter supplies three labeled anchors without destinations in the `nav` element of `index.html` file. 

Edit their opening tags of `a` tags in the root `index.html` to include correct `href` attributes. Keep their `id`s as they are.


1. Give the Schedule link `href="events/schedule.html"` to reach the schedule in a subfolder.
2. Give the About link `href="about.html"` to reach a page in the same folder.
3. Give the Contact link `href="/contact.html"` to start at the site root.

Press **Run** between clicks to return to the repair café. When you're done press **Submit** to check your answer.
