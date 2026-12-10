<!-- title: bsColors -->
<!-- lead: A broad palette of named CSS color helpers, exposed as text and background utility classes for quick styling. -->

# bsColors

Named CSS colors as text and background utility classes. Text utilities use the `.text-{color-name}` pattern, and background utilities use `.bg-{color-name}`.

## Preview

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

## Requirements

- None: plain CSS, no JavaScript.
- Works with or without Bootstrap.

## Quick start

Download [bs-colors.css](bs-colors.css) and link it, after Bootstrap if you use it. Then add a color class to an element.

```html
<!-- Bootstrap 5.3 (optional) -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />

<!-- bsColors -->
<link rel="stylesheet" href="bs-colors.css" />

<p class="text-coral">Coral text</p>
```

The stylesheet includes text classes and background-color variants. Class names use CSS color names in lowercase, with spaces converted to hyphens.

## Files

- [bs-colors.css](bs-colors.css) — color utility stylesheet
