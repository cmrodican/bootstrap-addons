# Bootstrap Addons

A curated collection of Bootstrap enhancements, UI controls, and interaction patterns for static websites.

This repository groups small, independent modules that can be dropped into Bootstrap-based projects without a build process or framework setup. Each component is designed to be easy to copy, adapt, and integrate into custom websites and pages, including dashboards, admin panels, kiosks, other static sites.  Some are bigger than others.

This project is not affiliated with Bootstrap. For the official project, see [bootstrap](https://github.com/twbs/bootstrap) and [getbootstrap.com](https://getbootstrap.com/).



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
| [Appmenu](./addons/app-menu) | Desktop-style application menu bar with dynamic actions and modal support. |
| [Enhanced Tables](./addons/enhanced-bootstrap-table) | Table enhancement with filtering, sorting, resizing, and JSON support. |
| [10foot UI](./addons/tv-navigation) | Keyboard-driven navigation for TV, kiosk, and remote-control experiences.  Very much a work in progress and not yet ready for production as-is. |
| [Color Switcher](./addons/color-switcher) | Light, dark and auto color-mode toggle. |
| [Documentation Pages](./addons/bootstrap-docs) | Bootstrap-docs-style layout, callouts and code blocks for your own documentation pages. |

## Featured modules

### Appmenu
The [Appmenu](./addons/app-menu) module adds a desktop-style application menu bar with hover navigation, modal-driven actions, and JavaScript-based menu configuration.

### Enhanced Tables
The [Enhanced Tables](./addons/enhanced-bootstrap-table) module turns a regular Bootstrap table into a richer data grid with sorting, filters, resizing, and JSON population support.

### 10foot UI
The [10foot UI](./addons/tv-navigation) module provides keyboard navigation patterns for TVs, remote controls, and kiosk interfaces. It is designed to make static Bootstrap pages easier to navigate without a mouse.

### Color Switcher
The [Color Switcher](./addons/color-switcher) add-on adds a floating light, dark and auto color-mode toggle that remembers each visitor's choice.

### Documentation Pages
The [Documentation Pages](./addons/bootstrap-docs) add-on contains styles and scripts for documentation pages and component examples. It is heavily inspired by and borrows from Bootstrap 5.3's <a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/">Documentation Pages</a>.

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
