#!/usr/bin/env python3
"""Extract the real Soft Keyboard v3 component from an omta checkout and
build minified assets for the landing page.

The keyboard ships to users only in minified form (omta assemble pipeline),
so this page publishes it the same way it ships — no readable source.

Anchor-based extraction (never line numbers): the DOM block runs from the
"Soft Keyboard v3" comment to the "FAB removed" comment in omta's body.html;
the CSS block from the "Soft Keyboard v3" comment to "#loginView" in
styles.css. Both are validated against the ids the component requires.

Usage:
  python3 tools/build_kb.py --omta <path-to-omta-checkout>/web/src
  python3 tools/build_kb.py --omta ... --inject   # also re-inject DOM fragments
"""
import argparse, json, os, pathlib, re, shutil, subprocess, sys
from hashlib import sha256

HERE = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_ESBUILD = pathlib.Path.home() / 'tmp/esbuild-bin/node_modules/.bin/esbuild'

REQUIRED_IDS = ['softKeyboard', 'kbCollapsed', 'kbFull', 'qwertyLayer', 'symbolLayer',
                'keyPopup', 'keyHint', 'flickBadge', 'layoutMenu', 'kbSettingsPanel',
                'kbLibraryPanel', 'kbClipboardPanel', 'snippetPanel']


def find_esbuild():
    env = os.environ.get('ESBUILD')
    if env:
        return pathlib.Path(env)
    which = shutil.which('esbuild')
    if which:
        return pathlib.Path(which)
    if DEFAULT_ESBUILD.exists():
        return DEFAULT_ESBUILD
    sys.exit('esbuild not found: set $ESBUILD, put esbuild on PATH, or npm i -g esbuild')


def run_esbuild(code, loader):
    r = subprocess.run([str(find_esbuild()), f'--loader={loader}', '--minify', '--charset=utf8'],
                       input=code, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f'esbuild failed:\n{r.stderr}')
    return r.stdout


def slice_between(text, start_marker, end_marker, what):
    i = text.find(start_marker)
    j = text.find(end_marker, i)
    if i < 0 or j < 0:
        sys.exit(f'anchor not found for {what}: {start_marker!r} .. {end_marker!r}')
    return text[i:j]


def extract_i18n(i18n_path, dom, js):
    dom_keys = set(re.findall(r'data-i18n(?:-[\w-]+)?="([\w]+)"', dom))
    js_keys = set(re.findall(r"_keyboardT(?:Html)?\('([\w]+)'", js))
    script = """
        import { readFileSync } from 'node:fs';
        const source = readFileSync(process.argv[1]).toString('base64');
        const { OMT_I18N_DICTIONARIES } = await import('data:text/javascript;base64,' + source);
        const keys = new Set(JSON.parse(process.argv[2]));
        const translations = Object.assign({}, ...Object.values(OMT_I18N_DICTIONARIES));
        console.log(JSON.stringify(Object.fromEntries(Object.entries(translations).filter(([key]) =>
            keys.has(key) || /^(softkey_|snippets?(?:_|$)|sym_|kb_|paste_)/.test(key)))));
    """
    result = subprocess.run(['node', '--input-type=module', '-e', script, str(i18n_path),
                             json.dumps(sorted(dom_keys | js_keys))], check=True, capture_output=True, text=True)
    return json.loads(result.stdout)


def inject_markers(path, dom):
    """Replace the text between <!--KB:START--> and <!--KB:END--> with dom."""
    text = path.read_text()
    m = re.search(r'<!--KB:START-->\n(.*?)\n?<!--KB:END-->', text, re.S)
    if not m:
        sys.exit(f'{path.name}: KB:START/END markers missing')
    text = text[:m.start()] + '<!--KB:START-->\n' + dom + '\n<!--KB:END-->' + text[m.end():]
    path.write_text(text)
    print(f'  reinjected {path.name}')


def refresh_asset_version(page, asset):
    version = sha256((HERE / asset).read_bytes()).hexdigest()[:10]
    path = HERE / page
    text = path.read_text()

    def replace_url(match):
        url = re.sub(r'(?:\?|&amp;)v=[0-9a-f]+$', '', match[0])
        return url + ('&amp;' if '?' in url else '?') + 'v=' + version

    updated = re.sub(rf'(?<="){re.escape(asset)}(?:\?[^\s"]*)?(?=")', replace_url, text)
    if updated != text:
        path.write_text(updated)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--omta', required=True, help='path to omta web/src')
    ap.add_argument('--inject', action='store_true',
                    help='re-inject the DOM fragment into demo-phone.html')
    args = ap.parse_args()
    src = pathlib.Path(args.omta).expanduser()

    # --- DOM fragment ---
    body = (src / 'body.html').read_text()
    dom = slice_between(body, '<!-- Soft Keyboard v3', '<!-- FAB removed', 'kb DOM')
    dom = dom[:dom.rstrip().rfind('</div>') + len('</div>')]  # drop trailing blank lines
    # published artifacts stay minified/clean: drop internal comments entirely
    dom = re.sub(r'[ \t]*<!--.*?-->[ \t]*\n?', '', dom, flags=re.S)
    dom = re.sub(r'\n{3,}', '\n\n', dom)
    for rid in REQUIRED_IDS:
        if f'id="{rid}"' not in dom:
            sys.exit(f'extracted DOM is missing id="{rid}" — anchors drifted, aborting')
    (HERE / 'partials').mkdir(exist_ok=True)
    (HERE / 'partials/kb.dom.html').write_text(dom + '\n')
    (HERE / 'partials/kb.dom.js').write_text(
        'document.write(' + json.dumps(dom) + ');\n')
    print(f'partials/kb.dom.html: {len(dom)} bytes')

    # --- CSS ---
    styles = (src / 'styles.css').read_text()
    css = slice_between(styles, '/* Soft Keyboard v3 */', '#loginView {', 'kb CSS')
    css += slice_between(styles, '/* Soft keyboard keys */',
                         'body.theme-light #snippetPanel .sp-item', 'kb light CSS')
    if '#softKeyboard' not in css or '#keyPopup' not in css:
        sys.exit('extracted CSS looks wrong — anchors drifted, aborting')
    css_min = run_esbuild(css, loader='css')
    (HERE / 'assets/kb.css').write_text(css_min)
    print(f'assets/kb.css: {len(css_min)} bytes')

    # --- JS ---
    keyboard = (src / 'js/soft_keyboard.js').read_text()
    pinyin = (src / 'js/kb_pinyin.js').read_text()
    dictionary = (src / 'kb-pinyin-dict.txt').read_text()
    cfg = (src / 'kb-config.json').read_text().strip()
    json.loads(cfg)
    attribution = '/*! Pinyin dictionary: AOSP (Copyright 2009, Apache-2.0) and amzxyz / Wanxiang Pinyin (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Adapted with tone removal, selection and ranking. */'
    component = re.sub(r'^export ', '', pinyin + '\n' + keyboard, flags=re.M)
    js = (f'(function() {{\nconst KB_CONFIG = {cfg};\n{attribution}\n'
          '/* The preview keeps clipboard history in memory and uses only sample entries. */\n'
          'const navigator = { vibrate: window.navigator.vibrate?.bind(window.navigator) };\n'
          f'const PINYIN_DICT = {json.dumps(dictionary, ensure_ascii=False)};\n'
          + component + '\nwindow.__omtSoftKeyboard = { SoftKeyboard, lookupPinyin: createPinyinLookup(PINYIN_DICT) };\n})();\n')
    js_min = run_esbuild(js, loader='js')
    (HERE / 'assets/kb.js').write_text(js_min)
    print(f'assets/kb.js: {len(js_min.encode("utf-8"))} bytes')

    # --- i18n bridge data ---
    i18n = extract_i18n(src / 'js/i18n.js', dom, keyboard)
    js_i18n = 'window.OMT_KB_I18N = ' + json.dumps(i18n, ensure_ascii=False, separators=(',', ':')) + ';\n'
    (HERE / 'assets/kb-i18n.js').write_text(js_i18n)
    print(f'assets/kb-i18n.js: {len(js_i18n.encode("utf-8"))} bytes ({len(i18n)} keys)')

    # --- reinjection ---
    if args.inject:
        inject_markers(HERE / 'demo-phone.html', dom)
    for asset in ('assets/kb.css', 'assets/kb.js', 'assets/kb-i18n.js'):
        refresh_asset_version('demo-phone.html', asset)
    for page in ('index.html', 'test-kb.html'):
        refresh_asset_version(page, 'demo-phone.html')


if __name__ == '__main__':
    main()
