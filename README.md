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
docs/          # project documentation, such as the Getting Started guide
site/          # project website: home page styles and the documentation page template (docs.html)
index.html     # project website: home page
```

| Add-on | Description |
| --- | --- |
| [Appmenu](./addons/appmenu) | Desktop-style application menu bar with dynamic actions and modal support. |
| [Enhanced Tables](./addons/enhanced-tables) | Table enhancement with filtering, sorting, resizing, and JSON support. |
| [10foot UI](./addons/10foot-ui) | Keyboard-driven navigation for TV, kiosk, and remote-control experiences.  Very much a work in progress and not yet ready for production as-is. |
| [Color Switcher](./addons/color-switcher) | Light, dark and auto color-mode toggle. |
| [Documentation Pages](./addons/bootstrap-docs) | Bootstrap-docs-style layout, callouts and code blocks for your own documentation pages. |

## Featured modules

### Appmenu
The [Appmenu](./addons/appmenu) module adds a desktop-style application menu bar with hover navigation, modal-driven actions, and JavaScript-based menu configuration.

### Enhanced Tables
The [Enhanced Tables](./addons/enhanced-tables) module turns a regular Bootstrap table into a richer data grid with sorting, filters, resizing, and JSON population support.

### 10foot UI
The [10foot UI](./addons/10foot-ui) module provides keyboard navigation patterns for TVs, remote controls, and kiosk interfaces. It is designed to make static Bootstrap pages easier to navigate without a mouse.

### Color Switcher
The [Color Switcher](./addons/color-switcher) add-on adds a floating light, dark and auto color-mode toggle that remembers each visitor's choice.

### Documentation Pages
The [Documentation Pages](./addons/bootstrap-docs) add-on contains styles and scripts for documentation pages and component examples. It is heavily inspired by and borrows from Bootstrap 5.3's <a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/">Documentation Pages</a>.

## Getting started

1. Choose an add-on from the table above.
2. Copy its CSS and JavaScript files into your project.
3. Link them after Bootstrap, as shown in the add-on's README.

The [Getting Started guide](./docs/getting-started.md) covers requirements, downloading the files, a complete example page and using several add-ons together.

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
