// Builds a documentation page (docs.html?name=<name>) from the lists below: page title,
// sidebar, buttons, an add-on's own stylesheets and scripts for live examples, and the Markdown
// that bootstrap-docs.js then renders. Load this script before bootstrap-docs.js.
//
// To add an add-on: put its files and README.md in addons/<name>/, then add an entry to ADDONS.
// To add a documentation page: write docs/<name>.md, then add an entry to DOCS.
(() => {
  'use strict'

  const REPO = 'https://github.com/cmrodican/bootstrap-addons'

  // Project documentation, from docs/<name>.md. label: sidebar and fallback title.
  const DOCS = [
    {
      name: 'getting-started',
      label: 'Getting Started',
      description: 'How to choose an add-on, get its files and add it to a Bootstrap page.'
    }
  ]

  // label: sidebar and fallback title. css, js: files in addons/<name>/ that the live examples
  // need; scripts load in the order given. A <script> inside an "html example" block runs once
  // the README is rendered and those scripts have loaded.
  // links: [text, path in addons/<name>/] shown as buttons; "Browse source" is always added.
  const ADDONS = [
    {
      name: 'appmenu',
      label: 'Appmenu',
      description: 'A configurable desktop-style menu bar for Bootstrap web applications.',
      links: [['Open the demo', 'examples/index.html']]
    },
    {
      name: 'enhanced-tables',
      label: 'Enhanced Tables',
      description: 'Add filtering, sorting, and column resizing to Bootstrap tables.',
      css: ['enhanced-tables.css'],
      js: ['enhanced-tables.js', 'enhanced-tables-json.js']
    },
    {
      name: '10foot-ui',
      label: '10foot UI',
      description: 'Keyboard, gamepad, and remote-control navigation for TV and kiosk web interfaces.',
      links: [['Try the test page', 'examples/test-page.html'], ['View the Netflix-style demo', 'examples/netflix-demo.html']]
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

  const requested = new URLSearchParams(location.search).get('name')
  const doc = DOCS.find(d => d.name === requested)
  const addon = doc || ADDONS.find(a => a.name === requested)
  if (!addon) {
    location.replace('../index.html#addons')
    return
  }
  const dir = doc ? '../docs/' : `../addons/${addon.name}/`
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

  // Mark the current section in the top navbar.
  const section = document.getElementById(doc ? 'nav-docs' : 'nav-addons')
  section.classList.add('active')
  section.setAttribute('aria-current', 'true')

  const fillNav = (nav, pages) => {
    for (const a of pages) {
      const link = el('a', { className: 'bd-links-link d-inline-block rounded', href: `docs.html?name=${a.name}`, textContent: a.label })
      if (a === addon) {
        link.classList.add('active')
        link.setAttribute('aria-current', 'page')
      }
      const item = el('li')
      item.append(link)
      nav.append(item)
    }
  }
  fillNav(document.getElementById('doc-nav'), DOCS)
  fillNav(document.getElementById('addon-nav'), ADDONS)

  const buttons = document.getElementById('addon-links')
  const links = (addon.links || []).map(([text, path]) => [text, dir + path])
  links.push(doc ? ['View on GitHub', `${REPO}/blob/main/docs/${addon.name}.md`] : ['Browse source', `${REPO}/tree/main/addons/${addon.name}`])
  links.forEach(([text, href], i) => {
    const button = el('a', { className: `btn ${i === 0 ? 'btn-primary' : 'btn-outline-secondary'}`, href, textContent: `${text} ` })
    button.append(el('i', { className: 'bi bi-arrow-up-right' }))
    button.lastChild.setAttribute('aria-hidden', 'true')
    buttons.append(button)
  })

  document.getElementById('doc-content').dataset.source = doc ? `${dir}${addon.name}.md` : `${dir}README.md`

  // Markdown links to an add-on (addons/<name>/README.md) or a documentation page
  // (docs/<name>.md) work on GitHub. Here, send them to that page instead of the raw Markdown.
  const addonsRoot = new URL('../addons/', location.href)
  const docsRoot = new URL('../docs/', location.href)
  document.addEventListener('docs:rendered', event => {
    event.target.querySelectorAll('a[href]').forEach(link => {
      const url = new URL(link.href)
      if (url.origin !== location.origin) return
      let name
      if (url.pathname.startsWith(addonsRoot.pathname)) {
        name = url.pathname.slice(addonsRoot.pathname.length).match(/^([a-z0-9-]+)\/(?:README\.md)?$/)?.[1]
        if (!ADDONS.some(a => a.name === name)) return
      } else if (url.pathname.startsWith(docsRoot.pathname)) {
        name = url.pathname.slice(docsRoot.pathname.length).match(/^([a-z0-9-]+)\.md$/)?.[1]
        if (!DOCS.some(d => d.name === name)) return
      } else {
        return
      }
      link.href = `docs.html?name=${name}${url.hash}`
    })
  })
})()
