// Builds an add-on page (addon.html?name=<name>) from the list below: page title, sidebar,
// buttons, the add-on's own stylesheets and scripts for live examples, and the README that
// bootstrap-docs.js then renders. Load this script before bootstrap-docs.js.
//
// To add an add-on: put its files and README.md in addons/<name>/, then add an entry here.
(() => {
  'use strict'

  const REPO = 'https://github.com/cmrodican/bootstrap-addons'

  // label: sidebar and fallback title. css, js: files in addons/<name>/ that the live examples
  // need; scripts load in the order given. A <script> inside an "html example" block runs once
  // the README is rendered and those scripts have loaded.
  // links: [text, path in addons/<name>/] shown as buttons; "Browse source" is always added.
  const ADDONS = [
    {
      name: 'app-menu',
      label: 'App Menu',
      description: 'A configurable desktop-style menu bar for Bootstrap web applications.',
      links: [['Open the demo', 'examples/index.html']]
    },
    {
      name: 'css-grid',
      label: 'CSS Grid',
      description: 'Responsive CSS Grid utilities and semantic layout helpers for Bootstrap projects.',
      css: ['css-grid.css']
    },
    {
      name: 'enhanced-bootstrap-table',
      label: 'Enhanced Table',
      description: 'Add filtering, sorting, and column resizing to Bootstrap tables.',
      css: ['enhanced-bootstrap-table.css'],
      js: ['enhanced-bootstrap-table.js', 'enhanced-bootstrap-table-json.js'],
      links: [['Open the demo', 'examples/index.html']]
    },
    {
      name: 'segmented-buttons',
      label: 'Segmented Buttons',
      description: 'Style horizontal and vertical segmented buttons for Bootstrap interfaces.',
      css: ['segmented-buttons.css'],
      links: [['Open the example', 'examples/index.html']]
    },
    {
      name: 'tv-navigation',
      label: 'TV Navigation',
      description: 'Keyboard, gamepad, and remote-control navigation for TV and kiosk web interfaces.',
      links: [['Try the test page', 'examples/test-page.html'], ['View the Netflix-style demo', 'examples/netflix-demo.html']]
    },
    {
      name: 'bs-colors',
      label: 'bsColors',
      description: 'Named text and background color classes for Bootstrap websites.',
      css: ['bs-colors.css'],
      links: [['Open bs-colors.css', 'bs-colors.css']]
    },
    {
      name: 'color-switcher',
      label: 'Color Switcher',
      description: 'A light, dark and auto color-mode toggle for Bootstrap 5.3 sites.'
    },
    {
      name: 'bootstrap-docs',
      label: 'Documentation Pages',
      description: 'A stylesheet for documentation pages and component demos, inspired by Bootstrap 5.3\'s documentation.',
      links: [['Open the stylesheet', 'bootstrap-docs.css']]
    }
  ]

  const addon = ADDONS.find(a => a.name === new URLSearchParams(location.search).get('name'))
  if (!addon) {
    location.replace('../index.html#addons')
    return
  }
  const dir = `../addons/${addon.name}/`
  const el = (tag, props = {}) => Object.assign(document.createElement(tag), props)

  document.title = `${addon.label} — Bootstrap Addons`
  document.querySelector('meta[name="description"]').content = addon.description
  document.getElementById('doc-title').textContent = addon.label

  for (const file of addon.css || []) {
    document.head.append(el('link', { rel: 'stylesheet', href: dir + file }))
  }

  // async: false keeps the scripts running in order, so a later file can use an earlier one.
  const scriptsLoaded = Promise.all((addon.js || []).map(file => new Promise((resolve, reject) => {
    const script = el('script', { src: dir + file, async: false })
    script.onload = resolve
    script.onerror = () => reject(new Error(`Could not load ${dir + file}`))
    document.head.append(script)
  })))

  // Scripts inserted with innerHTML never run, so replace each one in a live example with a
  // fresh <script> element, once the add-on's own scripts are available.
  document.addEventListener('docs:rendered', event => {
    scriptsLoaded.then(() => {
      event.target.querySelectorAll('.bd-example script').forEach(old => {
        const script = el('script', { textContent: old.textContent })
        for (const { name, value } of old.attributes) script.setAttribute(name, value)
        old.replaceWith(script)
      })
    }).catch(error => console.error(error))
  })

  const nav = document.getElementById('addon-nav')
  for (const a of ADDONS) {
    const link = el('a', { className: 'bd-links-link d-inline-block rounded', href: `addon.html?name=${a.name}`, textContent: a.label })
    if (a === addon) {
      link.classList.add('active')
      link.setAttribute('aria-current', 'page')
    }
    const item = el('li')
    item.append(link)
    nav.append(item)
  }

  const buttons = document.getElementById('addon-links')
  const links = (addon.links || []).map(([text, path]) => [text, dir + path])
  links.push(['Browse source', `${REPO}/tree/main/addons/${addon.name}`])
  links.forEach(([text, href], i) => {
    const button = el('a', { className: `btn ${i === 0 ? 'btn-primary' : 'btn-outline-secondary'}`, href, textContent: `${text} ` })
    button.append(el('i', { className: 'bi bi-arrow-up-right' }))
    button.lastChild.setAttribute('aria-hidden', 'true')
    buttons.append(button)
  })

  document.getElementById('doc-content').dataset.source = dir + 'README.md'

  // A README links to another add-on as ../<name>/README.md, which works on GitHub.
  // Here, send those links to that add-on's page instead of the raw Markdown.
  const addonsRoot = new URL('../addons/', location.href)
  document.addEventListener('docs:rendered', event => {
    event.target.querySelectorAll('a[href]').forEach(link => {
      const url = new URL(link.href)
      if (url.origin !== addonsRoot.origin || !url.pathname.startsWith(addonsRoot.pathname)) return
      const match = url.pathname.slice(addonsRoot.pathname.length).match(/^([a-z0-9-]+)\/(?:README\.md)?$/)
      if (match && ADDONS.some(a => a.name === match[1])) link.href = `addon.html?name=${match[1]}${url.hash}`
    })
  })
})()
