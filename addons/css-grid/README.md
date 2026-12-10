<!-- title: CSS Grid -->
<!-- lead: Use responsive, CSS-only grid utilities alongside Bootstrap, or structure a whole page with semantic layout regions. -->

# CSS Grid

Two stylesheets that can be used together or separately:

- `css-grid.css` provides grid utilities such as responsive column spans and start positions.
- `semantic-grid.css` provides a page-level template using header, navigation, main, sidebar, and footer areas.

## Preview

```html example
<div class="grid">
  <div class="g-col-12 g-col-md-8 p-3 bg-body-tertiary border rounded">Main content</div>
  <div class="g-col-12 g-col-md-4 p-3 bg-body-tertiary border rounded">Sidebar</div>
</div>
```

## Requirements

- None: plain CSS, no JavaScript.
- Works with or without Bootstrap.

## Quick start

Download [css-grid.css](css-grid.css) and link it, after Bootstrap if you use it. Then create a `.grid` container and set spans on its children.

```html
<!-- Bootstrap 5.3 (optional) -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />

<!-- CSS Grid -->
<link rel="stylesheet" href="css-grid.css" />

<div class="grid">
  <div class="g-col-12 g-col-md-8">Main content</div>
  <div class="g-col-12 g-col-md-4">Sidebar</div>
</div>
```

## Utility grid

A responsive grid system inspired by Bootstrap's grid, implemented with CSS Grid and custom properties.

- **12 columns** by default, configurable with CSS variables.
- **Responsive breakpoints** for `sm`, `md`, `lg`, `xl` and `xxl`, matching Bootstrap's.
- **Column spans** such as `.g-col-6` and **start positions** such as `.g-start-3`.
- **Gap control** with the `--bs-gap` variable.

### Column starts

Start an item at a given column with `.g-start-*`:

```html example
<div class="grid">
  <div class="g-col-4 g-start-3 p-3 bg-body-tertiary border rounded">Starts at column 3, spans 4</div>
</div>
```

### Customize columns, rows and gap

Override the variables on the `.grid` container:

```css
.grid {
  --bs-columns: 16;
  --bs-rows: 2;
  --bs-gap: 1rem;
}
```

### Class reference

| Class | Effect |
| --- | --- |
| `.g-col-{N}` | Span `N` columns (1–12) |
| `.g-start-{N}` | Start at column `N` (1–11) |
| `.g-col-{bp}-{N}` | Span `N` columns from breakpoint `bp` up (`sm`, `md`, `lg`, `xl`, `xxl`) |
| `.g-start-{bp}-{N}` | Start at column `N` from breakpoint `bp` up |

## Semantic page layout

`semantic-grid.css` maps HTML5 semantic elements to named grid areas, giving a classic "holy grail" layout: header, navigation, main content, sidebar and footer. On smaller screens the areas stack.

Download [semantic-grid.css](semantic-grid.css), link it, and wrap the semantic elements in `.grid-container`:

```html
<link rel="stylesheet" href="semantic-grid.css" />

<div class="grid-container">
  <header>Site title</header>
  <nav>Navigation</nav>
  <main>Page content</main>
  <aside>Sidebar</aside>
  <footer>Footer</footer>
</div>
```

To change column widths or the arrangement of areas on desktop, edit the `.grid-container` rule. You can add `grid-area` properties for other elements in the same way.

## Files

- [css-grid.css](css-grid.css) — utility grid classes
- [semantic-grid.css](semantic-grid.css) — semantic page layout
