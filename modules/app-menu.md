<!-- title: App Menu -->
<!-- lead: Bring the familiar File / Edit / View / Help pattern to Bootstrap-powered web applications with a menu configured in JavaScript. -->

## What it does

<div class="bd-callout bd-callout-info">

**It builds on Bootstrap, it doesn't replace it.** Load Bootstrap's CSS and JavaScript first, then the Appmenu CSS.

</div>

The app menu generates a desktop-style menu bar from a JavaScript configuration. It supports switching between open top-level menus on hover, actions routed through handlers, and Bootstrap modal integration.

- Define menu labels and items in one place.
- Connect commands to your application's own action functions.
- Use included examples for clipboard, find, and segmented-button patterns.

## Quick start

Start from the included demo page and its dependencies. The example uses Bootstrap 5.3 and Bootstrap Icons.

```html
<!-- Include Bootstrap 5.3 and Bootstrap Icons -->
<link rel="stylesheet" href="appmenu/css/style.css">
<div id="navbar-container"></div>
<div id="modal-container"></div>
<script src="js/script.js"></script>
```

<div class="bd-callout bd-callout-info">

The supplied example page includes the required containers and Bootstrap bundle. Use it as the integration reference.

</div>

## Requirements

- Bootstrap 5.3+
- Bootstrap Icons for the sample modal

## Project files

- [index.html](../appmenu/index.html) — working example page
- [js/script.js](../appmenu/js/script.js) — menu setup, configuration, and actions
- [css/style.css](../appmenu/css/style.css) — menu presentation
- [README.md](../appmenu/README.md) — detailed setup notes
