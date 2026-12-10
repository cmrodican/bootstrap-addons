<!-- title: TV Navigation Framework -->
<!-- lead: Add directional keyboard, gamepad, and remote-style focus navigation to interfaces built for TVs, kiosks, and large screens. -->

# TV Navigation Framework

<div class="bd-callout bd-callout-warning">

**In progress.** This add-on is still being developed and is not ready for production use. Its features, files and API may change.

</div>

A lightweight navigation layer for Bootstrap-based interfaces designed for remote controls, TV screens, kiosks, or touchless browsing. It moves focus between elements in the direction pressed, so the interface works without a mouse. It suits smart TV interfaces, remote-driven kiosks and large-screen interfaces, and keyboard-first and accessibility-focused applications.

- Directional movement between focusable elements.
- Keyboard and gamepad support.
- Focus management for modals and dynamic content.
- Optional focus styles, help, status, and audio feedback.

## Requirements

- Bootstrap 5.3 CSS.
- Bootstrap 5.3 JavaScript, if your page uses Bootstrap modals: the framework uses it to close them.

## Quick start

Download [tv-navigation.css](tv-navigation.css) and [tv-navigation.js](tv-navigation.js) and link them after Bootstrap. Creating an instance initializes the navigation behavior.

```html
<!-- Bootstrap 5.3 -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />

<!-- TV Navigation -->
<link rel="stylesheet" href="tv-navigation.css" />

<button class="tv-nav-focusable">Play</button>
<a class="tv-nav-focusable" href="/browse">Browse</a>

<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
<script src="tv-navigation.js"></script>
<script>
  const tvNavigation = new TVNavigationFramework({
    enableAudio: false
  });
</script>
```

<div class="bd-callout bd-callout-warning">

The framework starts automatically in its constructor; do not call `init()` again. Set `enableAudio: false` if your interface should not initialize optional audio feedback.

</div>

## Options

Pass options to the constructor. Anything you leave out keeps its default.

```js
const tvNavigation = new TVNavigationFramework({
  enableAudio: false,
  focusableSelector: '.tv-nav-focusable, button, a'
});
```

| Option | Default | Effect |
| --- | --- | --- |
| `enableAudio` | `true` | Sets up optional audio feedback |
| `enableGamepad` | `true` | Listens for gamepad input |
| `enableFocusTrapping` | `true` | Keeps focus inside an open modal |
| `focusableSelector` | `'.tv-nav-focusable, button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'` | Elements that can receive focus |
| `skipSelector` | `'.tv-nav-skip'` | Elements to leave out of navigation |
| `modalSelector` | `'.modal, .offcanvas, [role="dialog"], [role="alertdialog"]'` | Elements treated as modals for focus trapping |
| `debugMode` | `false` | Logs navigation details to the console |

<div class="bd-callout bd-callout-info">

`enableVisualFeedback`, `enableKeyboard`, `enableBreadcrumbs`, `enableHelp` and `audioVolume` are also accepted, but the current version doesn't use them yet.

</div>

## Files

- [tv-navigation.js](tv-navigation.js) — main framework
- [tv-navigation.css](tv-navigation.css) — focus and interface styles
- [tv-navigation-themes.css](tv-navigation-themes.css) — optional themes
- [tv-navigation-utils.js](tv-navigation-utils.js) — helpers for testing and debugging
- `legacy/` — the earlier v1.0 build; no page in this repository uses it, and it is kept for reference only
- [examples/test-page.html](examples/test-page.html) — interactive keyboard navigation test page
- [examples/netflix-demo.html](examples/netflix-demo.html) — larger-screen media layout with themes
- [examples/index.html](examples/index.html) — demonstration hub
- [examples/simple-navigation.html](examples/simple-navigation.html) — a simplified test implementation (`SimpleTVNavigation`) with its own CSS and JavaScript, separate from the framework
