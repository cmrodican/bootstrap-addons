// Renders a module's Markdown file into the page using marked.js, styled by bootstrap-docs.css.
// The file comes from data-source on #doc-content (default: README.md).
(() => {
  'use strict'

  const content = document.getElementById('doc-content')
  const SOURCE = content.dataset.source || 'README.md'
  const toc = document.getElementById('TableOfContents')

  const slug = text => text.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '')
  const escapeHtml = str => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  const renderer = new marked.Renderer()

  // Headings get an id and a hover anchor, as in the Bootstrap docs.
  renderer.heading = (text, level) => {
    const id = slug(text)
    return `<h${level} id="${id}">${text}<a class="anchor-link" href="#${id}" aria-label="Link to this section: ${escapeHtml(text.replace(/<[^>]*>/g, ''))}"></a></h${level}>\n`
  }

  // Fenced code becomes a bare <pre><code class="language-*">; bs-code-blocks.js then wraps it
  // in a .bd-code-snippet with a copy button. "html example" also renders a live .bd-example first.
  renderer.code = (code, infostring) => {
    const [name, flag] = (infostring || '').trim().split(/\s+/)
    const lang = name || 'plaintext'
    const block = `<pre><code class="language-${lang}">${escapeHtml(code)}</code></pre>\n`
    return flag === 'example' ? `<div class="bd-example">${code}</div>\n${block}` : block
  }

  // Wide tables scroll inside .table-responsive, using the docs table styling.
  renderer.table = (header, body) =>
    `<div class="table-responsive"><table class="table"><thead>${header}</thead><tbody>${body}</tbody></table></div>\n`

  const buildToc = () => {
    const items = [...content.querySelectorAll('h2, h3')]
    let html = '<ul>'
    let open = false
    items.forEach(h => {
      const label = h.firstChild.textContent
      if (h.tagName === 'H3') {
        if (!open) { html += '<ul>'; open = true }
        html += `<li><a href="#${h.id}">${escapeHtml(label)}</a></li>`
      } else {
        if (open) { html += '</ul>'; open = false }
        html += `<li><a href="#${h.id}">${escapeHtml(label)}</a></li>`
      }
    })
    toc.innerHTML = html + (open ? '</ul>' : '') + '</ul>'
    if (items.length) {
      new bootstrap.ScrollSpy(document.body, { target: '#TableOfContents', rootMargin: '0px 0px -40%' })
    }
  }

  const render = markdown => {
    // Page title and lead come from comments at the top of the Markdown file.
    const meta = key => (markdown.match(new RegExp(`<!--\\s*${key}:\\s*(.*?)\\s*-->`)) || [])[1]
    const title = meta('title')
    if (title) document.getElementById('doc-title').textContent = title
    document.getElementById('doc-lead').textContent = meta('lead') || ''

    content.innerHTML = marked.parse(markdown, { renderer, gfm: true })

    // A leading "# Title" repeats the page title shown above the content, so drop it.
    const h1 = content.firstElementChild
    if (h1 && h1.tagName === 'H1') {
      if (!title) document.getElementById('doc-title').textContent = h1.firstChild.textContent
      h1.remove()
    }

    // Resolve relative links and images against the Markdown file, not the page,
    // so one README reads correctly both on GitHub and on the site.
    const base = new URL(SOURCE, location.href)
    content.querySelectorAll('a[href], img[src]').forEach(el => {
      const attr = el.tagName === 'A' ? 'href' : 'src'
      const value = el.getAttribute(attr)
      if (!/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(value)) el.setAttribute(attr, new URL(value, base).href)
    })

    buildToc()
    if (window.bsCodeBlocks) window.bsCodeBlocks(content)
    else if (window.Prism) Prism.highlightAllUnder(content)
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()

    // Let the page adjust the rendered content, for example to rewrite links.
    content.dispatchEvent(new CustomEvent('docs:rendered', { bubbles: true }))
  }

  fetch(SOURCE)
    .then(response => {
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
      return response.text()
    })
    .then(render)
    .catch(error => {
      content.innerHTML = `<div class="bd-callout bd-callout-danger"><p>Could not load <code>${SOURCE}</code> (${escapeHtml(String(error.message))}). Serve this folder over HTTP, for example <code>python3 -m http.server</code>, because browsers block <code>fetch()</code> on <code>file://</code> pages.</p></div>`
    })
})()
