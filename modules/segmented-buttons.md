<!-- title: Segmented Buttons -->
<!-- lead: Group a set of related actions into a single, polished control with horizontal and vertical segmented button styles. -->

## Preview

The CSS styles the direct children as connected segments, preserving the outer button shape and adding separators.

```html example
<button type="button" class="btn btn-primary btn-segmented">
  <span>Day</span>
  <span>Week</span>
  <span>Month</span>
</button>
```

## Quick start

Include Bootstrap and the add-on stylesheet, then place segment elements inside a Bootstrap button.

```html
<link rel="stylesheet" href="segmented-buttons/segmented-buttons.css">
```

For a vertical arrangement, add `btn-segmented-vertical` to the button. Segments may contain text, icons, or other inline content.

```html example
<button type="button" class="btn btn-outline-secondary btn-segmented-vertical">
  <span><i class="bi bi-scissors"></i> Cut</span>
  <span><i class="bi bi-files"></i> Copy</span>
  <span><i class="bi bi-clipboard"></i> Paste</span>
</button>
```

## Requirements

- Bootstrap button styles
- Bootstrap Icons are optional

## Project files

- [segmented-buttons.css](../addons/segmented-buttons/segmented-buttons.css) — reusable styles
- [examples/index.html](../addons/segmented-buttons/examples/index.html) — complete demo
- [README.md](../addons/segmented-buttons/README.md) — quick reference
