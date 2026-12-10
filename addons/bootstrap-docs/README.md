<!-- title: Documentation Pages -->
<!-- lead: A stylesheet for your own documentation pages and component demos, heavily inspired by and borrowing from Bootstrap 5.3's Documentation Pages.  It is being used to power the documentation pages on this very project, including this one! -->

# Documentation Pages

Documentation Pages is heavily inspired by and borrows from Bootstrap 5.3's <a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/">Documentation Pages</a>. Its stylesheet, `bootstrap-docs.css`, is based on the one that powers the layout and components of [getbootstrap.com/docs](https://getbootstrap.com/docs/). Load it next to Bootstrap 5.3 and you can reuse the same classes in your own docs, demos and component showcases without installing anything.

On the [project website](https://cmrodican.github.io/bootstrap-addons/site/addon.html?name=bootstrap-docs) this page is a live demo. It is written in Markdown, rendered in your browser by [marked.js](https://marked.js.org/), and styled entirely by `bootstrap-docs.css`: the navbar, sidebar, "On this page" table of contents, callouts, examples and code blocks all come from that one file.

## Requirements

- Bootstrap 5.3 CSS and JavaScript, loaded before `bootstrap-docs.css`. It builds on Bootstrap; it doesn't replace it. The "On this page" scroll tracking and the copy buttons' tooltips use Bootstrap's JavaScript.
- Bootstrap Icons, for the copy buttons on code blocks.
- For [Markdown pages](#markdown-pages): [marked.js](https://marked.js.org/) and [Prism](https://prismjs.com/).

## Quick start

Download [bootstrap-docs.css](bootstrap-docs.css) and link it after Bootstrap:

```html
<!-- Bootstrap 5.3 and Bootstrap Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />

<!-- Documentation Pages -->
<link rel="stylesheet" href="bootstrap-docs.css" />

<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
```

Then use the docs layout classes:

```html
<div class="container-xxl bd-gutter bd-layout">
  <aside class="bd-sidebar">…</aside>
  <main class="bd-main">
    <div class="bd-intro">…</div>
    <div class="bd-toc">…</div>
    <div class="bd-content">…</div>
  </main>
</div>
```

## Page layout

| Class | Purpose |
| --- | --- |
| `.bd-navbar` | Sticky top navbar with the signature gradient edge |
| `.bd-layout` | Two column grid: sidebar and main (from `lg` up) |
| `.bd-sidebar` | Left navigation column |
| `.bd-main` | Grid holding the intro, table of contents and content |
| `.bd-intro` | Page title and lead paragraph |
| `.bd-toc` | Sticky "On this page" navigation |
| `.bd-content` | The article body, with docs typography for headings, lists and tables |

## Callouts

Use `.bd-callout` with a color modifier to highlight notes.

<div class="bd-callout bd-callout-info">

**Info.** Neutral context or a helpful tip.

</div>

<div class="bd-callout bd-callout-warning">

**Warning.** Something to check before you ship.

</div>

<div class="bd-callout bd-callout-danger">

**Danger.** A mistake that will break something.

</div>

```html
<div class="bd-callout bd-callout-info">
  <strong>Info.</strong> Neutral context or a helpful tip.
</div>
```

## Live examples

Fence a block as `html example` in your Markdown and `bootstrap-docs.js` renders it in a `.bd-example` panel, followed by its highlighted source, the same pattern the official docs use.

```html example
<div class="d-flex flex-wrap gap-2">
  <button type="button" class="btn btn-primary">Primary</button>
  <button type="button" class="btn btn-outline-secondary">Secondary</button>
  <span class="badge text-bg-success align-self-center">Badge</span>
</div>
```

```html example
<div class="alert alert-warning mb-0" role="alert">
  Examples render with your page's active Bootstrap theme.
</div>
```

## The grid

The stylesheet also includes Bootstrap's CSS Grid utilities. Set the columns on `.grid` and span them with `.g-col-*`:

```html example
<div class="grid text-center">
  <div class="g-col-6 p-2 border rounded">.g-col-6</div>
  <div class="g-col-3 p-2 border rounded">.g-col-3</div>
  <div class="g-col-3 p-2 border rounded">.g-col-3</div>
</div>
```

<div class="bd-callout bd-callout-warning">

**Check for overlap.** Bootstrap's own `.grid` and `.g-col-*` classes use the same names. Review the file before loading it with a Bootstrap build that already includes the grid.

</div>

## Light and dark mode

The layout, navbar, sidebar, callouts and palette swatches are built from Bootstrap's CSS variables (`--bs-primary`, `--bs-body-bg`, `--bs-border-color` and so on), so loading any Bootstrap theme, such as a Bootswatch build, gives them its colors. Code blocks are the exception: their syntax highlighting uses the fixed light and dark palettes from the Bootstrap docs, set in the `--base*` and `--bd-pre-bg` variables, which you can override to match your theme. Use the theme button in the corner of this page to switch between light and dark.

## Markdown pages

`bootstrap-docs.js` turns a Markdown file into a docs page. Download [bootstrap-docs.js](bootstrap-docs.js) and [bs-code-blocks.js](bs-code-blocks.js), give the content element a `data-source`, then load marked.js, Prism and the two scripts:

```html
<h1 id="doc-title"></h1>
<p class="bd-lead" id="doc-lead"></p>
<nav id="TableOfContents"></nav>
<div class="bd-content" id="doc-content" data-source="my-page.md"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/autoloader/prism-autoloader.min.js"></script>
<script src="bs-code-blocks.js"></script>
<script src="bootstrap-docs.js"></script>
```

The page title and lead come from `<!-- title: ... -->` and `<!-- lead: ... -->` comments at the top of the Markdown file. Relative links and images in the Markdown are resolved against the Markdown file's own folder, so the same file reads correctly on GitHub and on your site. Browsers block `fetch()` on `file://` pages, so serve the folder over HTTP while you work, for example with `python3 -m http.server`.

## Files

- [bootstrap-docs.css](bootstrap-docs.css) — documentation and grid styles
- [bootstrap-docs.js](bootstrap-docs.js) — renders a Markdown file into a docs page
- [bs-code-blocks.js](bs-code-blocks.js) — wraps, highlights and adds copy buttons to code blocks
- [bs-code-blocks.css](bs-code-blocks.css) — standalone code-block styles, if you don't load `bootstrap-docs.css`
- [examples/code-blocks.html](examples/code-blocks.html) — code-block demo
