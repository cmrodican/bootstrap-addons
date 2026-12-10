# Bootstrap Addons

A curated collection of Bootstrap enhancements, UI controls, and interaction patterns for static websites.

This repository groups small, independent modules that can be dropped into Bootstrap-based projects without a build process or framework setup. Each component is designed to be easy to copy, adapt, and integrate into custom dashboards, admin panels, kiosks, and static marketing sites.

This project is not affiliated with Bootstrap. For the official project, see [bootstrap](https://github.com/twbs/bootstrap) and [getbootstrap.com](https://getbootstrap.com/).

## Project website

The static project website is ready to publish with GitHub Pages at [cmrodican.github.io/bootstrap-addons](https://cmrodican.github.io/bootstrap-addons/). It includes an overview and a page for each add-on. Each add-on page is `site/addon.html?name=<name>`, which renders that add-on's `README.md`, so the README is the single source for its documentation. To add an add-on to the site, add an entry to the list in [site/addon.js](./site/addon.js).

To publish or update it, configure GitHub Pages in the repository settings to deploy from the root of the `main` branch. The site uses plain HTML and CSS and does not require a build step.

## Repository structure

```
addons/        # the add-ons: copy files from here into your project
  <name>/
    <name>.css / <name>.js   main files
    examples/                demo pages
    README.md                documentation
site/          # project website: home page styles and the add-on page template
index.html     # project website: home page
```

| Add-on | Description |
| --- | --- |
| [app-menu](./addons/app-menu) | Desktop-style application menu bar with dynamic actions and modal support. |
| [bootstrap-docs](./addons/bootstrap-docs) | Bootstrap-docs-style layout, callouts and code blocks for your own documentation pages. |
| [bs-colors](./addons/bs-colors) | Named text and background color classes. |
| [color-switcher](./addons/color-switcher) | Light, dark and auto color-mode toggle. |
| [css-grid](./addons/css-grid) | CSS Grid utilities and semantic layout helpers for Bootstrap layouts. |
| [enhanced-bootstrap-table](./addons/enhanced-bootstrap-table) | Table enhancement with filtering, sorting, resizing, and JSON support. |
| [segmented-buttons](./addons/segmented-buttons) | Button group styling for segmented controls and compact action toolbars. |
| [tv-navigation](./addons/tv-navigation) | Keyboard-driven navigation for TV, kiosk, and remote-control experiences. |

## Featured modules

### App Menu
The [app-menu](./addons/app-menu) module adds a desktop-style application menu bar with hover navigation, modal-driven actions, and JavaScript-based menu configuration.

### CSS Grid
The [css-grid](./addons/css-grid) module introduces utility classes that extend Bootstrap layouts with CSS Grid patterns, including responsive column spans and semantic page layouts.

### Enhanced Bootstrap Table
The [enhanced-bootstrap-table](./addons/enhanced-bootstrap-table) module turns a regular Bootstrap table into a richer data grid with sorting, filters, resizing, and JSON population support.

### TV Navigation Framework
The [tv-navigation](./addons/tv-navigation) module provides keyboard navigation patterns for TVs, remote controls, and kiosk interfaces. It is designed to make static Bootstrap pages easier to navigate without a mouse.

### Segmented Buttons
The [segmented-buttons](./addons/segmented-buttons) module adds horizontally or vertically segmented button layouts for compact action groups and menu-like controls.

### Documentation Pages
The [bootstrap-docs](./addons/bootstrap-docs) add-on contains styles and scripts for documentation pages and component examples. It is heavily inspired by and borrows from Bootstrap 5.3's <a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/">Documentation Pages</a>.

## Getting started

1. Browse the add-on folders under `addons/` to choose the component you need.
2. Open the module's local README, demo HTML file, or example page.
3. Copy the relevant CSS or JavaScript file into your project and include it alongside Bootstrap.
4. Customize the component by editing its configuration or example markup.

## Browser support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

Contributions are welcome. If you would like to improve a component, add examples, or document usage more clearly, please open an issue or submit a pull request. See [CONTRIBUTING.md](./CONTRIBUTING.md) for how the repository is organized.

## License

This project is licensed under the terms of the [GNU General Public License v2.0](./LICENSE).

---

Happy coding! 🚀
