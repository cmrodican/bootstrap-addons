#!/usr/bin/env python3
"""Report local href/src/Markdown links that do not resolve to a file in the repo.

Usage: python3 .github/scripts/check-links.py [repo-root]
Exits with status 1 if any link is broken. External (http) links are not checked.
"""
import os, re, subprocess, sys
from urllib.parse import unquote

root = sys.argv[1] if len(sys.argv) > 1 else '.'
files = subprocess.run(['git', '-C', root, 'ls-files', '-co', '--exclude-standard'],
                       capture_output=True, text=True).stdout.split()
attr = re.compile(r'''(?:href|src)\s*=\s*["']([^"']+)["']''')
md = re.compile(r'\]\(([^)\s]+)\)')
skip = re.compile(r'^(?:[a-z]+:|//|#|\$\{|\{)')
bad = 0
for rel in files:
    if not rel.endswith(('.html', '.md')):
        continue
    text = open(os.path.join(root, rel), encoding='utf-8', errors='replace').read()
    # Ignore code shown as text: escaped markup and fenced Markdown blocks.
    text = re.sub(r'```.*?```', '', text, flags=re.S)
    if rel.endswith('.md'):
        text = re.sub(r'`[^`\n]*`', '', text)
    text = re.sub(r'&lt;.*?&gt;', '', text, flags=re.S)
    targets = attr.findall(text) + (md.findall(text) if rel.endswith('.md') else [])
    for t in targets:
        if skip.match(t):
            continue
        path = unquote(t.split('#')[0].split('?')[0])
        if not path:
            continue
        full = os.path.normpath(os.path.join(root, os.path.dirname(rel), path))
        if not os.path.exists(full):
            bad += 1
            print(f'{rel}: {t}')
print(f'{bad} broken local link(s)')
sys.exit(1 if bad else 0)
