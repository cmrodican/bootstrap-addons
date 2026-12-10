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

The menu is defined by the `menuData` array near the top of `app-menu.js`. While the add-on is in progress there is no separate configuration file, so you edit `app-menu.js` itself.

```js
const menuData = [
  {
    label: "File",
    items: [
      { label: "New", action: "logAction", shortcut: "Ctrl+N" },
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

Each top-level entry has a `label` and an `items` array. Each item can use these properties:

| Property | Effect |
| --- | --- |
| `label` | Text shown in the menu |
| `action` | Name of a global function to call, routed through `handleMenuAction()` |
| `modal` | ID of a Bootstrap modal to open, without the `#` |
| `separator` | `true` draws a divider instead of an item |
| `shortcut` | Keyboard shortcut, shown next to the label and handled from the keyboard |
| `id` | ID for the generated menu item, so you can target it from your own code |

<div class="bd-callout bd-callout-warning">

**Write shortcuts without spaces**, for example `Ctrl+N`. The keyboard handler matches shortcuts in the form `ctrl+n`, so a shortcut written as `Ctrl + N` is displayed but never triggers. The sample `menuData` in `app-menu.js` currently uses the spaced form.

</div>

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

`logStatus()` writes to the `#app-status` element. The sample editing and zoom actions also look for `#editor` and `#zoom-level` elements, as in the [demo page](examples/index.html).

## Keyboard navigation

| Key | Effect |
| --- | --- |
| <kbd>Alt</kbd> | Moves focus to the first top-level menu |
| <kbd>←</kbd> <kbd>→</kbd> | Move between top-level menus; if a menu is open, open the neighboring one instead |
| <kbd>↓</kbd> | Open the focused menu, then move down its items |
| <kbd>↑</kbd> | Move up the items of an open menu |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | Open the focused menu, or activate the focused item |
| <kbd>Esc</kbd> | Close the menu |

## Startup

`app-menu.js` starts itself when the page has loaded, so you don't call anything. On `DOMContentLoaded` it checks that Bootstrap's JavaScript is present, builds the menu bar, creates the sample About modal, and turns on hover switching, keyboard navigation and shortcuts. If something fails, the error is shown in `#app-status`.

## Files

- [app-menu.js](app-menu.js) — menu configuration, actions, and menu generation and hover logic
- [app-menu.css](app-menu.css) — menu presentation
- [examples/index.html](examples/index.html) — working demo
- [examples/clipboard.html](examples/clipboard.html) — clipboard actions example
- [examples/clipboard.js](examples/clipboard.js) — script for the clipboard example
- [examples/find.html](examples/find.html) — find-in-page example
- [examples/find.js](examples/find.js) — find-in-page script (not currently loaded by `find.html`, which has its own inline script)
