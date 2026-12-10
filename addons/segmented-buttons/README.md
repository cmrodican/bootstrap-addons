<!-- title: Segmented Buttons -->
<!-- lead: Group a set of related actions into a single, polished control with horizontal and vertical segmented button styles. -->

# Segmented Buttons

A Bootstrap-friendly styling pattern that presents several related actions as one cohesive control, for toolbars, button clusters and menu-like action groups.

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
<link rel="stylesheet" href="segmented-buttons.css">
```

For a vertical arrangement, add `btn-segmented-vertical` to the button. Segments may contain text, icons, or other inline content.

```html example
<button type="button" class="btn btn-outline-secondary btn-segmented-vertical">
  <span><i class="bi bi-scissors"></i> Cut</span>
  <span><i class="bi bi-files"></i> Copy</span>
  <span><i class="bi bi-clipboard"></i> Paste</span>
</button>
```

To shade one segment, for example to set an icon apart from its label, the [example page](examples/index.html) defines a small `bg-darker` utility. It is not part of `segmented-buttons.css`, so add it yourself:

```css
.bg-darker { background: rgba(0, 0, 0, 0.15); }
```

```html
<button type="button" class="btn btn-success btn-segmented">
  <span class="bg-darker"><i class="bi bi-check"></i></span>
  <span>Success</span>
</button>
```

## Requirements

- Bootstrap button styles
- Bootstrap Icons are optional

## Files

- [segmented-buttons.css](segmented-buttons.css) — reusable styles
- [examples/index.html](examples/index.html) — complete demo of the available styles
