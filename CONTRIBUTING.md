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

Name the main files after the folder. Put extra files next to them with the same prefix, for example `10foot-ui-themes.css`.

## Documentation

An add-on's `README.md` is its only documentation: GitHub shows it in the folder, and the website renders it at `site/docs.html?name=<name>`.

- Start the file with two comments, which the website uses for the page title and introduction:

  ```markdown
  <!-- title: My Add-on -->
  <!-- lead: One sentence that says what it does. -->
  ```

- Follow the same outline as the other add-ons:

  ```markdown
  # Name

  (in-progress callout, only for unfinished add-ons)

  One paragraph on what it is and when to use it, optionally followed by a feature list.

  ## Preview        a live `html example`, for visual add-ons only
  ## Requirements   always present: Bootstrap parts, icons, other libraries
  ## Quick start    download the files, the link tags, the smallest working markup
  ## ...            add-on-specific sections: usage, options, API
  ## Files          every file, including examples: [file](file) — purpose
  ```

- Style: sentence-case headings, American spelling, `js` as the fence label for JavaScript, 2-space indentation in code, and `/>` at the end of `<link>` tags. In Quick start, use these exact lines for whichever of Bootstrap and Bootstrap Icons the add-on needs:

  ```html
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/css/bootstrap.min.css" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.9/js/bootstrap.bundle.min.js"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.13.2/font/bootstrap-icons.min.css" />
  ```

- Keep license, contributing and browser-support notes in the root README, not in each add-on's README.
- Write links relative to the add-on's folder, such as `[demo](examples/index.html)`. They work on GitHub and on the website.
- Link to another add-on as `../<name>/README.md`. On GitHub that opens its README; on the website it opens its page.
- Fence a block as `html example` to show a live preview above the code on the website. GitHub shows it as ordinary HTML.

## Documentation pages

Project-wide guides, such as [Getting Started](docs/getting-started.md), live in `docs/` as `<name>.md`. They follow the same rules as an add-on's README: start with the `title` and `lead` comments, and write links relative to the file, such as `../addons/<name>/README.md`.

To add one to the website, add an entry for it to the `DOCS` list in [site/docs.js](site/docs.js). It appears under **Documentation** in the sidebar, at `site/docs.html?name=<name>`.

## Adding an add-on to the website

1. Create `addons/<name>/` with the layout above.
2. Add an entry for it to the list in [site/docs.js](site/docs.js). List the stylesheets its live examples need under `css`.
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
