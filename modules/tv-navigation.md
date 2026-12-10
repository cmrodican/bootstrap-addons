<!-- title: TV Navigation Framework -->
<!-- lead: Add directional keyboard, gamepad, and remote-style focus navigation to interfaces built for TVs, kiosks, and large screens. -->

## Navigation features

- Directional movement between focusable elements.
- Keyboard and gamepad support.
- Focus management for modals and dynamic content.
- Optional focus styles, help, status, and audio feedback.

Use the focusable selector option to match the framework to your UI. The default selector includes buttons, links, form controls, and elements marked with `.tv-nav-focusable`.

## Quick start

Load the framework CSS and JavaScript. Creating an instance initializes the navigation behavior.

```html
<link rel="stylesheet"
  href="tv-navigation/tv-navigation.css">

<button class="tv-nav-focusable">Play</button>
<a class="tv-nav-focusable" href="/browse">Browse</a>

<script src="tv-navigation/tv-navigation.js"></script>
<script>
  const tvNavigation = new TVNavigationFramework({
    enableAudio: false
  });
</script>
```

<div class="bd-callout bd-callout-warning">

The framework starts automatically in its constructor; do not call `init()` again. Set `enableAudio: false` if your interface should not initialize optional audio feedback.

</div>

## Good fit for

- Smart TV interfaces
- Remote-driven kiosks
- Keyboard-first applications

## Examples and source

- [example.html](../addons/tv-navigation/examples/test-page.html) — interactive keyboard navigation test page
- [Netflix-style demo](../addons/tv-navigation/examples/netflix-demo.html) — larger-screen sample layout
- [tv-navigation.js](../addons/tv-navigation/tv-navigation.js) — main framework
- [tv-navigation.css](../addons/tv-navigation/tv-navigation.css) — focus and interface styles
- [tv-navigation-themes.css](../addons/tv-navigation/tv-navigation-themes.css) — theme styles
