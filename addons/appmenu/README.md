<!-- title: Appmenu -->
<!-- lead: Bring the familiar File / Edit / View / Help pattern to Bootstrap-powered web applications with a menu configured in JavaScript. -->

# Appmenu

A desktop-style application menu bar built on Bootstrap 5.3, providing a traditional **File / Edit / View / Help** experience that is generated from JavaScript.

- **Desktop look and feel:** a slim bar with underlined first letters on top-level items and a tight layout.
- **Hover to switch:** once a menu is open, hovering over a neighboring top-level item (for example from **File** to **Edit**) closes the current menu and opens the new one.
- **Dynamic configuration:** the whole menu is generated from one JavaScript array (`menuData`).
- **Bootstrap integration:** uses standard Bootstrap dropdowns, modals and utilities.
- **Action routing:** every item is routed through one `appmenu.handleMenuAction(action, label)` function.
- **Edit actions:** Cut, Copy, Paste and Select All work on text fields, editable areas and page text, from the mouse or the keyboard.
- **Find:** a floating Find bar (**Edit > Find** or <kbd>Ctrl</kbd>+<kbd>F</kbd>) highlights and counts matches and steps through them.
- **Simulated actions:** includes sample handlers for Zoom In / Out and Full Screen.

## Requirements

- Bootstrap 5.3 CSS and JavaScript, loaded before the Appmenu files. The menu builds on Bootstrap's dropdowns and modals and won't start without Bootstrap's JavaScript.
- Bootstrap Icons, for the sample About modal and the Find bar's Previous and Next buttons.

## Quick start

Download [appmenu.css](appmenu.css) and [appmenu.js](appmenu.js), then link them after Bootstrap and add the containers the menu fills. The [demo page](examples/index.html) is a complete working setup.

```html
<!-- Bootstrap 5.3 and Bootstrap Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />

<!-- Appmenu -->
<link rel="stylesheet" href="appmenu.css" />

<div id="appmenu"></div>
<div id="appmenu-status" class="alert alert-info">Action Status: Ready</div>
<div id="appmenu-modal-container"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
<script src="appmenu.js"></script>
```

## Configure the menu

The menu is defined by the `menuData` array near the top of `appmenu.js`. While the add-on is in progress there is no separate configuration file, so you edit `appmenu.js` itself.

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
      { label: "About", modal: "appmenu-about-modal" }
    ]
  }
];
```

Each top-level entry has a `label` and an `items` array. Each item can use these properties:

| Property | Effect |
| --- | --- |
| `label` | Text shown in the menu |
| `action` | Name of a function in `appmenu.actions` to call, routed through `appmenu.handleMenuAction()` |
| `modal` | ID of a Bootstrap modal to open, without the `#` |
| `separator` | `true` draws a divider instead of an item |
| `shortcut` | Keyboard shortcut, shown next to the label and handled from the keyboard. Write it with or without spaces, for example `Ctrl + N` or `Ctrl+N`. `Cmd` on a Mac counts as `Ctrl`. |
| `nativeShortcut` | `true` shows the shortcut in the menu but leaves the key to the browser. The sample menu uses it for Cut, Copy, Paste and Select All. |
| `id` | ID for the generated menu item, so you can target it from your own code |

## Settings

To change a setting, define `window.appmenuSettings` before `appmenu.js` loads. Settings you leave out keep their defaults.

```html
<script>
  window.appmenuSettings = { findShortcut: false, searchArea: '#content' };
</script>
<script src="appmenu.js"></script>
```

| Setting | Default | Effect |
| --- | --- | --- |
| `findShortcut` | `true` | `true`: <kbd>Ctrl</kbd>+<kbd>F</kbd> opens the Appmenu Find bar. `false`: <kbd>Ctrl</kbd>+<kbd>F</kbd> stays with the browser's own Find, and **Edit > Find** still opens the Find bar. |
| `searchArea` | `null` | CSS selector for the element the Find bar searches. `null` searches the whole page. The menu bar, the Find bar, modals and form fields are never searched. |

## Implement actions

Each item's `action` names a function in `appmenu.actions`. `appmenu.js` keeps all its other code to itself, so `window.appmenu` is the only global it adds. The function receives the action name and the item's label, so one function can serve several items. Add or replace actions in a script after `appmenu.js`:

```js
// Referenced in menuData as { label: "New", action: "logAction" }
// Called as appmenu.actions.logAction('logAction', 'New')
appmenu.actions.logAction = function (action, label) {
  appmenu.logStatus(`Menu Action: ${label || action}`);
};

// Referenced in menuData as { label: "Close", action: "closeApplication" }
appmenu.actions.closeApplication = function () {
  appmenu.logStatus('Application Closed (Simulated)');
};
```

`appmenu.logStatus()` writes to the `#appmenu-status` element. The sample zoom actions also look for an `#appmenu-zoom-level` element, as in the [demo page](examples/index.html). `appmenu.settings` holds the settings in effect.

## Keyboard navigation

| Key | Effect |
| --- | --- |
| <kbd>Alt</kbd> | Moves focus to the first top-level menu |
| <kbd>←</kbd> <kbd>→</kbd> | Move between top-level menus; if a menu is open, open the neighboring one instead |
| <kbd>↓</kbd> | Open the focused menu, then move down its items |
| <kbd>↑</kbd> | Move up the items of an open menu |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | Open the focused menu, or activate the focused item |
| <kbd>Esc</kbd> | Close the menu |

## Keyboard shortcuts

Shortcuts set in `menuData` work from anywhere on the page, with some exceptions:

- **Cut, Copy, Paste and Select All** (<kbd>Ctrl</kbd>+<kbd>X</kbd>, <kbd>C</kbd>, <kbd>V</kbd>, <kbd>A</kbd>) are left to the browser, which handles them without asking for clipboard permission. The menu items still run the Appmenu versions.
- **Some browsers keep certain shortcuts for themselves.** Firefox and GNOME Web never pass <kbd>Ctrl</kbd>+<kbd>W</kbd> or <kbd>Ctrl</kbd>+<kbd>N</kbd> to the page: they close the tab or open a new window instead. Chrome passes them to the menu once focus is inside the page. Don't rely on these shortcuts for actions users need; the **Close** and **New** menu items work in every browser.
- **Focus must be in the page.** Shortcuts reach the menu only after the user has clicked in the page; while focus is in the browser's address bar or toolbar, the browser handles every key.

## Find

**Edit > Find** opens a floating bar below the menu bar. With `findShortcut` on (the default), <kbd>Ctrl</kbd>+<kbd>F</kbd> opens it too.

| Key | Effect |
| --- | --- |
| Typing | Highlights every match of two or more characters, ignoring case, and scrolls to the first |
| <kbd>Enter</kbd> | Next match, wrapping from the last to the first |
| <kbd>Shift</kbd>+<kbd>Enter</kbd> | Previous match |
| <kbd>Esc</kbd> | Close the bar, remove the highlights and return focus to where it was |

Search text is matched literally, so characters such as `(` or `.` have no special meaning. Matches are wrapped in `<mark class="appmenu-find-match">`, and the current one also has the class `current`.

## Startup

`appmenu.js` starts itself when the page has loaded, so you don't call anything. On `DOMContentLoaded` it checks that Bootstrap's JavaScript is present, builds the menu bar, creates the sample About modal and the Find bar, and turns on hover switching, keyboard navigation and shortcuts. If something fails, the error is shown in `#appmenu-status`.

## Files

- [appmenu.js](appmenu.js) — settings, menu configuration, actions, menu generation, keyboard handling and Find
- [appmenu.css](appmenu.css) — menu and Find bar presentation
- [examples/index.html](examples/index.html) — working demo of the menu, Edit actions and Find
