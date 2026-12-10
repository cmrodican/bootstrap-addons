<!-- title: App Menu -->
<!-- lead: Bring the familiar File / Edit / View / Help pattern to Bootstrap-powered web applications with a menu configured in JavaScript. -->

# App Menu

<div class="bd-callout bd-callout-warning">

**In progress.** This add-on is still being developed and is not ready for production use. Its features, files and API may change.

</div>

A desktop-style application menu bar built on Bootstrap 5.3, providing a traditional **File / Edit / View / Help** experience that is generated from JavaScript.

- **Desktop look and feel:** a slim bar with underlined first letters on top-level items and a tight layout.
- **Hover to switch:** once a menu is open, hovering over a neighboring top-level item (for example from **File** to **Edit**) closes the current menu and opens the new one.
- **Dynamic configuration:** the whole menu is generated from one JavaScript array (`menuData`).
- **Bootstrap integration:** uses standard Bootstrap dropdowns, modals and utilities.
- **Action routing:** every item is routed through one `handleMenuAction(action)` function.
- **Simulated actions:** includes handlers for Cut / Copy / Paste, Zoom In / Out and Full Screen.

## Requirements

- Bootstrap 5.3 CSS and JavaScript, loaded before the App Menu files. The menu builds on Bootstrap's dropdowns and modals and won't start without Bootstrap's JavaScript.
- Bootstrap Icons, for the sample About modal.

## Quick start

Download [app-menu.css](app-menu.css) and [app-menu.js](app-menu.js), then link them after Bootstrap and add the containers the menu fills. The [demo page](examples/index.html) is a complete working setup.

```html
<!-- Bootstrap 5.3 and Bootstrap Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />

<!-- App Menu -->
<link rel="stylesheet" href="app-menu.css" />

<div id="navbar-container"></div>
<div id="app-status" class="alert alert-info">Action Status: Ready</div>
<div id="modal-container"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
<script src="app-menu.js"></script>
```

## Configure the menu

Edit the `menuData` array in `app-menu.js` to define your menu structure.

```js
const menuData = [
  {
    label: "File",
    items: [
      { label: "New", action: "logAction" },
      // Separators are marked with separator: true
      { label: "---", separator: true },
      { label: "Close", action: "closeApplication" }
    ]
  },
  {
    label: "Help",
    items: [
      // Open a Bootstrap modal by its ID
      { label: "About", modal: "aboutModal" }
    ]
  }
];
```

## Implement actions

Each item's `action` names a global JavaScript function.

```js
// Referenced in menuData as { label: "New", action: "logAction" }
window.logAction = function (action) {
  logStatus(`Menu Action: ${action} clicked.`);
};

// Referenced in menuData as { label: "Close", action: "closeApplication" }
window.closeApplication = function () {
  logStatus('Application Closed (Simulated)');
};
```

## Initialize

The component sets itself up on page load. Keep these calls in your `DOMContentLoaded` listener:

```js
document.addEventListener('DOMContentLoaded', () => {
  generateMenuBar();
  createAboutModal(); // only if you use the example About modal
  initializeDesktopMenuHover();
});
```

## Files

- [app-menu.js](app-menu.js) — menu configuration, actions, and menu generation and hover logic
- [app-menu.css](app-menu.css) — menu presentation
- [examples/index.html](examples/index.html) — working demo
- [examples/clipboard.html](examples/clipboard.html) — clipboard actions example
- [examples/clipboard.js](examples/clipboard.js) — script for the clipboard example
- [examples/find.html](examples/find.html) — find-in-page example
- [examples/find.js](examples/find.js) — find-in-page script (not currently loaded by `find.html`, which has its own inline script)
