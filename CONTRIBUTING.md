# Contributing

Issues and pull requests are welcome. This page explains where things go.

## Add-on layout

Each add-on lives in its own folder under `addons/`, named in lowercase with hyphens:

```
addons/<name>/
  <name>.css        main stylesheet, if any
  <name>.js         main script, if any
  examples/         demo pages
  README.md         the add-on's documentation
```

Name the main files after the folder. Put extra files next to them with the same prefix, for example `tv-navigation-themes.css`.

## Documentation

An add-on's `README.md` is its only documentation: GitHub shows it in the folder, and the website renders it at `site/addon.html?name=<name>`.

- Start the file with two comments, which the website uses for the page title and introduction:

  ```markdown
  <!-- title: My Add-on -->
  <!-- lead: One sentence that says what it does. -->
  ```

- Write links relative to the add-on's folder, such as `[demo](examples/index.html)`. They work on GitHub and on the website.
- Fence a block as `html example` to show a live preview above the code on the website. GitHub shows it as ordinary HTML.

## Adding an add-on to the website

1. Create `addons/<name>/` with the layout above.
2. Add an entry for it to the list in [site/addon.js](site/addon.js). List the stylesheets its live examples need under `css`.
3. Add a card for it to [index.html](index.html).

## Previewing

The add-on pages load their README with `fetch()`, which browsers block on `file://` pages. Serve the repository over HTTP instead:

```sh
python3 -m http.server
```

Then open <http://localhost:8000/>.

## Before you open a pull request

Check that every local link still resolves:

```sh
python3 .github/scripts/check-links.py
```

The same check runs on every push and pull request.
