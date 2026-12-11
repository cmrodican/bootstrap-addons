/* ==========================================================

    Bootstrap-docs style code blocks: wrap, highlight, copy

    Runs automatically on page load. For content added later
    (e.g. rendered Markdown), call window.bsCodeBlocks(element).

   ========================================================== */

(function () {
  var COPY_LABEL = 'Copy to clipboard';

  // Remove common leading indentation and surrounding blank lines
  function tidy(text) {
    var lines = text.replace(/\r\n?/g, '\n').replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
    var indent = Math.min.apply(null, lines.filter(function (l) { return l.trim(); })
      .map(function (l) { return l.match(/^[ \t]*/)[0].length; }));
    if (isFinite(indent) && indent > 0) {
      lines = lines.map(function (l) { return l.slice(indent); });
    }
    return lines.join('\n');
  }

  // 1. Wrap any bare <pre><code class="language-*"> in the docs markup
  function wrap(root) {
    root.querySelectorAll('pre > code[class*="language-"]').forEach(function (code) {
      var pre = code.parentElement;
      if (pre.closest('.bd-code-snippet')) return;

      code.textContent = tidy(code.textContent);

      var snippet = document.createElement('div');
      snippet.className = 'bd-code-snippet';
      snippet.innerHTML =
        '<div class="bd-clipboard">' +
          '<button type="button" class="btn-clipboard" aria-label="' + COPY_LABEL + '">' +
            '<i class="bi bi-clipboard"></i>' +
          '</button>' +
        '</div>' +
        '<div class="highlight"></div>';

      pre.parentNode.insertBefore(snippet, pre);
      snippet.querySelector('.highlight').appendChild(pre);

      // Prism looks for language-* on <pre> as well, so keep them in sync
      var lang = code.className.match(/language-\S+/);
      if (lang && !pre.className.match(/language-/)) {
        pre.className = (pre.className + ' ' + lang[0]).trim();
      }
    });
  }

  // 2. Shell blocks: wrap each non-empty line so the "$ " prompt can be drawn in CSS
  var hookAdded = false;
  function highlight(root) {
    if (!window.Prism) return;
    if (!hookAdded) {
      Prism.hooks.add('before-insert', function (env) {
        if (!/^(bash|sh|shell)$/.test(env.language)) return;
        env.highlightedCode = env.highlightedCode.split('\n').map(function (line) {
          return line.trim() ? '<span class="line">' + line + '</span>' : line;
        }).join('\n');
      });
      hookAdded = true;
    }
    Prism.highlightAllUnder(root);
  }

  // 3. Copy buttons
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:absolute;left:-9999px;top:0;';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  function bindCopy(root) {
    root.querySelectorAll('.btn-clipboard').forEach(function (btn) {
      if (btn.dataset.bsCodeBlocks) return; // already wired up
      btn.dataset.bsCodeBlocks = 'true';

      var tip = bootstrap.Tooltip.getOrCreateInstance(btn, { title: COPY_LABEL });
      var icon = btn.querySelector('.bi');
      var timer;

      function resetTip() { tip.setContent({ '.tooltip-inner': COPY_LABEL }); }

      btn.addEventListener('click', function () {
        var highlightEl = btn.closest('.bd-code-snippet').querySelector('.highlight');
        var text = highlightEl.textContent.trim();

        copyText(text).then(function (ok) {
          if (ok) {
            tip.setContent({ '.tooltip-inner': 'Copied!' });
            icon.classList.replace('bi-clipboard', 'bi-check2');
            clearTimeout(timer);
            timer = setTimeout(function () { icon.classList.replace('bi-check2', 'bi-clipboard'); }, 2000);
          } else {
            tip.setContent({ '.tooltip-inner': (/mac/i.test(navigator.userAgent) ? '⌘' : 'Ctrl-') + 'C to copy' });
            var pre = highlightEl.querySelector('pre');
            var range = document.createRange();
            range.selectNodeContents(pre);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          }
          tip.show();
          btn.addEventListener('hidden.bs.tooltip', resetTip, { once: true });
        });
      });
    });
  }

  function bsCodeBlocks(root) {
    root = root || document;
    wrap(root);
    highlight(root);
    bindCopy(root);
  }
  window.bsCodeBlocks = bsCodeBlocks;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { bsCodeBlocks(); });
  } else {
    bsCodeBlocks();
  }

  // Demo only: dark mode toggle (delete if you don't need it)
  var toggle = document.getElementById('themeToggle');
  if (toggle) toggle.addEventListener('click', function () {
    var root = document.documentElement;
    root.setAttribute('data-bs-theme', root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
  });
})();
