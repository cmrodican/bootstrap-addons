<!-- title: Getting Started -->
<!-- lead: Pick an add-on, copy its files into your project, and link them after Bootstrap. No package manager, build step or framework required. -->

# Getting Started

Bootstrap Addons is a set of independent add-ons for websites built with Bootstrap 5.3. Each one is a CSS file, a JavaScript file or both, which you copy into your project and link from your pages. Use one, several or all of them; none of them depends on another.

## Choose an add-on

| Add-on | What it does |
| --- | --- |
| [Appmenu](../addons/appmenu/README.md) | A desktop-style File / Edit / View / Help menu bar for web applications, configured in JavaScript. |
| [Enhanced Tables](../addons/enhanced-tables/README.md) | Filtering, type-aware sorting and column resizing for existing Bootstrap tables, with optional JSON data loading. |
| [10foot UI](../addons/10foot-ui/README.md) | Keyboard, gamepad and remote-control navigation for TV, kiosk and large-screen interfaces. Still in progress and not yet ready for production. |
| [Color Switcher](../addons/color-switcher/README.md) | A light, dark and auto color-mode toggle that remembers each visitor's choice. |
| [Documentation Pages](../addons/bootstrap-docs/README.md) | The layout, callouts and code blocks of Bootstrap's own documentation, for your own docs and demos. These pages use it. |

## Requirements

Every add-on needs Bootstrap 5.3 CSS. Some also need Bootstrap's JavaScript or Bootstrap Icons:

| Add-on | Bootstrap JavaScript | Bootstrap Icons |
| --- | --- | --- |
| Appmenu | Required | Required |
| Enhanced Tables | Not needed | Required |
| 10foot UI | Only if your page uses Bootstrap modals | Not needed |
| Color Switcher | Required | Not needed |
| Documentation Pages | Required | Required |

Each add-on's page lists any other libraries it uses under **Requirements**.

## Get the files

Each add-on lives in its own folder under [`addons/`](https://github.com/cmrodican/bootstrap-addons/tree/main/addons), laid out the same way:

```text
addons/<name>/
  <name>.css      main stylesheet, if any
  <name>.js       main script, if any
  examples/       demo pages
  README.md       documentation
```

To get the files, do one of the following:

- **Download single files.** Open the add-on's folder on [GitHub](https://github.com/cmrodican/bootstrap-addons/tree/main/addons), open a file, and use **Download raw file**. Each add-on's **Quick start** lists exactly which files you need.
- **Download everything.** On the [repository page](https://github.com/cmrodican/bootstrap-addons), choose **Code > Download ZIP**.
- **Clone the repository:**

  ```sh
  git clone https://github.com/cmrodican/bootstrap-addons.git
  ```

Save the files anywhere in your project, then adjust the paths in your `<link>` and `<script>` tags to match.

## Add an add-on to a page

Link the add-on after Bootstrap: its stylesheet after Bootstrap's CSS, and its script after Bootstrap's JavaScript. This page uses Enhanced Tables, which only needs Bootstrap's CSS and Bootstrap Icons:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My page</title>

    <!-- 1. Bootstrap and Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />

    <!-- 2. The add-on's stylesheet -->
    <link rel="stylesheet" href="enhanced-tables.css" />
  </head>
  <body>
    <main class="container py-4">
      <!-- 3. The markup the add-on works on -->
      <table class="table" data-enhanced-tables>
        <thead>
          <tr>
            <th scope="col" data-column="name" data-type="text">Name</th>
            <th scope="col" data-column="joined" data-type="date">Joined</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Jane Doe</td><td>12/25/2020</td></tr>
          <tr><td>John Smith</td><td>07/04/2018</td></tr>
        </tbody>
      </table>
    </main>

    <!-- 4. Bootstrap's JavaScript, then the add-on's script -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
    <script src="enhanced-tables.js"></script>
  </body>
</html>
```

The `data-enhanced-tables` attribute tells Enhanced Tables to enhance the table when the page loads, so this page needs no script of its own. Other add-ons need different markup or a line of setup; each one's **Quick start** shows the smallest page that works.

## Use several add-ons together

The add-ons don't depend on each other and can share a page. Link Bootstrap once, then each add-on's files in any order.

Their class names, IDs and JavaScript names carry a prefix, so they won't clash with each other or with your own code:

| Add-on | Prefix | Examples |
| --- | --- | --- |
| Appmenu | `appmenu` | `#appmenu`, `.appmenu-bar`, `window.appmenu` |
| Enhanced Tables | `enhanced-tables` | `.enhanced-tables-resizable`, `data-enhanced-tables`, `EnhancedTables` |
| 10foot UI | `tenfoot` | `.tenfoot-focusable`, `--tenfoot-primary`, `TenFootUI` |
| Color Switcher and Documentation Pages | `bd-`, as in Bootstrap's docs | `.bd-mode-toggle`, `.bd-callout` |

## Customize an add-on

The files are plain, readable CSS and JavaScript, meant to be edited:

- **Change the look** by adding your own rules in a stylesheet linked after the add-on's. Enhanced Tables and Documentation Pages are built on Bootstrap's CSS variables, so a Bootstrap theme, such as a Bootswatch build, restyles them too. 10foot UI has its own `--tenfoot-*` variables and theme classes instead.
- **Change the behavior** with the settings or options an add-on's page documents, or by editing its script directly.
- **Switch color modes** with Bootstrap's `data-bs-theme` attribute. [Color Switcher](../addons/color-switcher/README.md) adds a toggle for it.

## Try the examples locally

Most add-ons include demo pages in their `examples/` folder, which you can open straight from your file system.

The add-on pages on this site load each README with `fetch()`, which browsers block on `file://` pages. To browse them locally, serve the repository over HTTP from its root folder:

```sh
python3 -m http.server
```

Then open <http://localhost:8000/>.

## Browser support

The add-ons support current versions of Chrome, Firefox, Safari and Edge: Chrome 90+, Firefox 88+, Safari 14+ and Edge 90+.

## Next steps

- Open an add-on's page from the sidebar for its options, API and live examples.
- Read [CONTRIBUTING.md](../CONTRIBUTING.md) to report a problem, suggest a change or add an add-on.
