<!-- title: bsColors -->
<!-- lead: A broad palette of named CSS color helpers, exposed as text and background utility classes for quick styling. -->

# bsColors

Named CSS colors as text and background utility classes.

## Preview

Text utilities use the `.text-{color-name}` pattern, and background utilities use `.bg-{color-name}`.

```html example
<p class="text-light-coral mb-1">.text-light-coral</p>
<p class="text-hot-pink mb-1">.text-hot-pink</p>
<p class="text-plum mb-1">.text-plum</p>
<p class="text-pale-green mb-1">.text-pale-green</p>
<p class="text-sky-blue mb-3">.text-sky-blue</p>
<div class="d-flex flex-wrap gap-2">
  <span class="bg-light-coral text-black px-3 py-2 rounded">.bg-light-coral</span>
  <span class="bg-hot-pink text-black px-3 py-2 rounded">.bg-hot-pink</span>
  <span class="bg-plum text-black px-3 py-2 rounded">.bg-plum</span>
  <span class="bg-pale-green text-black px-3 py-2 rounded">.bg-pale-green</span>
  <span class="bg-sky-blue text-black px-3 py-2 rounded">.bg-sky-blue</span>
</div>
```

## Quick start

Include the stylesheet after Bootstrap, then add a color class to an element.

```html
<link rel="stylesheet" href="bs-colors.css">

<p class="text-coral">Coral text</p>
```

The stylesheet includes text classes and background-color variants. Class names use CSS color names in lowercase, with spaces converted to hyphens.

## Requirements

- Plain CSS
- Works with or without Bootstrap

## Files

- [bs-colors.css](bs-colors.css) — color utility stylesheet
