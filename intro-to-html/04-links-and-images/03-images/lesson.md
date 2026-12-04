---
title: "Images"
slug: "images"
order: 3
language: "html"
summary: "Add images to HTML pages with src, meaningful alt text, dimensions, and image links."
seo_title: "Images | Introduction to HTML"
seo_description: "Learn how to add HTML images with src, descriptive alt text, dimensions, and clickable image links."
seo_keywords: ["HTML images", "img tag", "alt text", "image accessibility"]
validationRules: []
hints: ["Use `src` for the image address and `alt` for its text alternative.", "Write `width` and `height` as positive whole numbers without `px`."]
lesson_type: "coding"
runtime: "srcdoc"
---

Links connect different webpages. Websites will be very dull without images. If every content was only text content, I do not think internet would have been that popular. 

The `<img>` tag is self-closing tag, i.e. it has no content or closing tag. Its trailing `/` is optional in HTML. So, you can write it as `<img>` or `<img />`.

## Basic syntax

```html
<img src="cat.jpg" alt="A tabby cat sitting on a windowsill" />
```

`img` tag also includes several possible attributes as listed below.

| Attribute | Required | Description |
|-----------|----------|-------------|
| `src` | Yes | Path or URL to the image file |
| `alt` | Yes | Alternative text description. This is what gets displayed when the image is not loaded. |
| `width` | No | Width in pixels |
| `height` | No | Height in pixels |
| `title` | No | Title of the image. This is what gets displayed when the image is hovered. |

## The `src` attribute

The value of `src` attribute can be a relative path to an image in the same project or an absolute URL.

Here's an example of both.

```html
<!-- Relative path -->
<img src="images/logo.png" alt="Company logo" />

<!-- Absolute URL -->
<img src="https://commons.wikimedia.org/wiki/Special:FilePath/Fronalpstock_big.jpg?width=320" alt="Mountain landscape" />
```

## Importance of `alt` attribute

- Alt attribute is very important for accessibility and SEO. It is also used as a fallback text when the image is not loaded. In the early days of the internet, when internet was slower, images used to take a lot of time to load. At that time, `alt` text used to be displayed in place of the image. It is still displayed if the image is not loaded.
- Screen readers also read the `alt` text aloud for people who cannot easily view the image.
- Search engines also use alt text to understand the information about the image, so it is important to write a good `alt` text.

```html
<!-- Good: descriptive alt text -->
<img src="sunset.jpg" alt="Orange and pink sunset over the Pacific Ocean" />

<!-- Bad: missing alt text -->
<img src="sunset.jpg" />
```

## Controlling size

```html
<img src="photo.jpg" alt="Profile photo" width="200" height="200" />
```

Setting `width` and `height` lets the browser reserve space before the image. That helps avoid layout jumps when the image loads. CSS can still affect the final size.

Keep `width` and `height` in the image's proportions otherwise you might see the image distorted. Once you know more about CSS, you can use it to style your images.

## Linking an image

You can also create a link so that when the user clicks on an image, it will open a webpage. This is widely used in the logo of the website which will take you to the home page of the website.

To create a link, you can wrap an `<img>` in an `<a>` tag as shown below.

```html
<a href="https://www.example.com">
    <img src="banner.jpg" alt="Visit Example.com" />
</a>
```

## Check your page

Preview the page. If a remote image does not load, check its `src` and `alt` attributes; the tests do not require a network connection. Check that both images have useful `alt` text and that the first image is inside a link. You do not need to open an external page to complete the exercise.

Edit `index.html`, press **Run** to inspect your page, then **Submit** to check the tasks. You can submit after each step; later tasks may still be incomplete.

The supplied `images/dog.jpg` is available for your first image. For a remote image, you can use the public Wikimedia example above or choose another public HTTPS image. The checks validate markup, not successful downloads or the accuracy of a description. Read your alt text against the image yourself.

## Exercise

1. Add the first `<img>` with `src="images/dog.jpg"`. If you prefer a different image, use its full public HTTPS URL instead.
2. Add a second `<img>` after the first. Set its `src` to a full public HTTPS image URL.
3. Give **both images** non-empty, descriptive `alt` text.
4. Wrap the first `<img>` in an `<a>` element. Set the anchor’s `href` to a full HTTPS URL for a page related to that image, such as the original photo page.

The checks cannot judge whether your descriptions fit the images. Compare them yourself when the files load.
