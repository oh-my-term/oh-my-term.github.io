# ohmyterm.com

The [oh-my-term](https://github.com/oh-my-term) landing page, served via GitHub Pages.

Static site: no build step, no framework. Bilingual (中文 / English) — language is
detected from the browser and switchable in the nav (persisted in `localStorage`).

## Notable

- The homepage opens with a 2 × 2 Split View (`demo-phone.html?device=desktop&view=split&agents`). The top panes simulate Codex approval and Claude Code tool activity. The bottom panes accept local sample commands in xterm.js. No real agent or shell runs. The six agent icons come from the v5 visual registry.
- The terminal demo switches between desktop and mobile, with Normal View and
  Split View on each. Hover with a mouse, tap on a touchscreen, or use the buttons
  with a keyboard. The terminal shares the client's xterm.js 5.5.0 and Fit addon
  (MIT, see `assets/xterm/`). The workspace runs locally with sample devices,
  sessions, commands and output. Split View supports broadcast, grid sizing,
  draggable dividers and pane actions.
- The mobile demo uses the product's **Soft Keyboard v3** from omta 4.2.106,
  including the Pinyin dictionary and clipboard history. It runs inside the
  same-origin `demo-phone.html` iframe with memory-backed storage and a sample
  clipboard entry.
  `tools/build_kb.py` re-extracts and minifies it from an omta checkout
  (anchor-based, validates required ids, regenerates `assets/` and re-injects
  the DOM into `demo-phone.html`):

  ```bash
  python3 tools/build_kb.py --omta <path-to-omta-checkout>/web/src --inject
  ```

- Open `tools/test-home.html` on the local site to check the bilingual layout, full-width copy and mixed panes at desktop and mobile sizes.
- `test-kb.html` drives the iframe demo headlessly and asserts the full chain
  (expand-by-default, Esc / Ctrl+C through the pointer shim, input rendered by xterm,
  storage isolation, i18n bridge): all 15 checks print PASS.
- The social preview (`assets/og.png`) is a 1200 × 630 screenshot of `og.html`. Serve the site locally and wait for the demo to load before capturing it.
- Fonts are self-hosted latin subsets (IBM Plex Mono, Instrument Serif — both
  OFL, license texts in `fonts/`).
- Deploy: push to `main`, Pages serves from the branch root (`.nojekyll` set).
  Custom domain `ohmyterm.com` via the `CNAME` file.

## License

Site content: Apache-2.0. The light and dark Split View screenshots come from
omta 4.2.103 with the same example terminal output. The keyboard demo embeds the product’s minified keyboard.
