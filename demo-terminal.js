(function () {
  'use strict';

  const palette = {
    dark: { background: '#161410', foreground: '#ece2c9', cursor: '#78dda1', cursorAccent: '#161410',
      selectionBackground: '#364431', black: '#a4987f', red: '#fc8792', green: '#79dda1',
      yellow: '#f4ba62', cyan: '#83c8db', brightBlack: '#baa98b' },
    light: { background: '#f4efe1', foreground: '#30291c', cursor: '#167447', cursorAccent: '#f4efe1',
      selectionBackground: '#ccdfca', black: '#5d523c', red: '#a42938', green: '#166848',
      yellow: '#8b540c', cyan: '#185e71', brightBlack: '#6a5c43' }
  };

  const ansi = (code, text) => '\x1b[' + code + 'm' + text + '\x1b[0m';
  const ok = text => ansi(32, text);
  const info = text => ansi(36, text);
  const dim = text => ansi(90, text);
  const warn = text => ansi(33, text);
  const path = '~/workspace/api';
  const timeline = [
    '11:42:01  ' + ok('INFO') + '  API ready',
    '11:42:03  ' + ok('INFO') + '  GET /health 200',
    '11:42:05  ' + warn('WARN') + '  Retry scheduled',
    '11:42:06  ' + ok('INFO') + '  Retry succeeded'
  ];
  const testResults = ['running 24 tests',
    'test api::retries_on_timeout ... ' + ok('ok'),
    'test api::stops_after_limit ... ' + ok('ok'),
    ok('test result: ok. 24 passed; 0 failed')];
  const initial = {
    agent: ['$ codex', '╭─ ' + ansi(1, 'Codex') + ' ──────────────────────╮',
      '│ ' + dim('directory: ~/workspace/api') + ' │', '╰──────────────────────────────╯',
      '› Review the retry logic', ok('•') + ' Added timeout tests', warn('◐ Reviewing the diff…')],
    tests: ['$ cargo test', '', ...testResults, ''],
    logs: ['$ tail -f app.log', '', ...timeline, '']
  };
  const compact = {
    agent: ['$ codex', '› Review the retry logic', ok('•') + ' Added timeout tests', warn('◐ Reviewing the diff…')],
    tests: ['$ cargo test', 'running 24 tests', ok('✓ 24 passed; 0 failed')],
    logs: ['$ tail -f app.log', info('11:42:03') + '  GET /health 200', info('11:42:06') + '  Retry succeeded']
  };
  const commands = {
    'cargo test': () => testResults,
    'git status': () => [dim('On branch demo/retry-tests'), 'Changes not staged for commit:', '  ' + warn('modified:') + ' src/client.rs', '  ' + warn('modified:') + ' tests/retry.rs'],
    'git diff --stat': () => [' src/client.rs  | 12 ' + ok('++++++++') + ansi(31, '----'), ' tests/retry.rs | 16 ' + ok('++++++++++++++++'), ' 2 files changed, 24 insertions(+), 4 deletions(-)'],
    'tail -f app.log': () => timeline,
    'ls': () => ['Cargo.toml  Cargo.lock  src/  tests/'],
    'pwd': screen => [screen.directory.replace(/^~/, '/home/demo')],
    'whoami': () => ['demo'],
    'help': () => [info('cargo test · git status · git diff --stat · tail -f app.log'), info('pwd · ls · whoami · echo · clear')]
  };

  const clean = value => value.replace(/[\x00-\x1f\x7f-\x9f]/g, '');
  const width = char => /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7af\uff01-\uff60\u{1f300}-\u{1faff}]/u.test(char) ? 2 : 1;

  class DemoTerminal {
    constructor(session, viewport, onInput) {
      this.directory = clean(session.directory || (session.id === 'logs' ? path + '/logs' : path));
      this.id = session.id;
      this.prompt = session.id === 'agent' ? '› ' : '$ ';
      this.draft = [];
      this.cursor = 0;
      this.history = [];
      this.historyIndex = 0;
      this.savedDraft = [];
      this.terminal = new window.Terminal({
        cols: 72, rows: 20, convertEol: true, scrollback: 120,
        fontFamily: getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim(),
        fontSize: 12, lineHeight: 1.19, cursorStyle: 'block', cursorInactiveStyle: 'outline',
        cursorBlink: !matchMedia('(prefers-reduced-motion: reduce)').matches,
        theme: palette[document.documentElement.dataset.theme] || palette.dark
      });
      this.fitAddon = new window.FitAddon.FitAddon();
      this.terminal.loadAddon(this.fitAddon);
      this.terminal.open(viewport);
      this.terminal.onData(onInput);
      const started = initial[session.id] || [dim(this.directory), '$ ' + clean([session.launch, session.args].filter(Boolean).join(' ')), ''];
      this.ready = false;
      const resize = new ResizeObserver(() => this.resize());
      resize.observe(viewport);
      this.viewport = viewport;
      this.started = started;
    }

    resize() {
      if (!this.viewport.clientWidth || !this.viewport.clientHeight) return;
      const oldCols = this.terminal.cols;
      this.fitAddon.fit();
      if (!this.ready) {
        this.ready = true;
        const lines = this.terminal.rows <= 6 ? compact[this.id] || this.started : this.started;
        this.terminal.writeln(lines.join('\r\n'));
        this.redraw();
      } else if (oldCols !== this.terminal.cols) {
        this.redraw();
      }
    }

    theme(theme) {
      if (palette[theme]) this.terminal.options.theme = palette[theme];
    }

    font(size) {
      this.terminal.options.fontSize = size;
      this.resize();
    }

    redraw() {
      if (!this.ready) return;
      const limit = Math.max(1, this.terminal.cols - this.prompt.length - 2);
      let leftWidth = 0;
      let start = this.cursor;
      while (start > 0 && leftWidth + width(this.draft[start - 1]) < limit) {
        leftWidth += width(this.draft[--start]);
      }
      let total = leftWidth;
      let end = this.cursor;
      while (end < this.draft.length && total + width(this.draft[end]) <= limit) {
        total += width(this.draft[end++]);
      }
      const before = this.draft.slice(start, this.cursor).join('');
      const after = this.draft.slice(this.cursor, end).join('');
      this.terminal.write('\r\x1b[2K' + ok(this.prompt) + before + '\x1b7' + after + '\x1b8');
    }

    finish(text, output) {
      if (!this.ready) return;
      this.terminal.write('\r\x1b[2K' + ok(this.prompt) + text + '\r\n');
      if (output.length) this.terminal.writeln(output.join('\r\n'));
      this.draft = [];
      this.cursor = 0;
      this.historyIndex = this.history.length;
      this.savedDraft = [];
      this.redraw();
    }

    run() {
      const line = this.draft.join('');
      const key = line.trim().replace(/\s+/g, ' ');
      if (key) {
        this.history.push(line);
        if (this.history.length > 50) this.history.shift();
      }
      if (key === 'clear') {
        this.terminal.write('\x1b[2J\x1b[H');
        this.draft = [];
        this.cursor = 0;
        this.historyIndex = this.history.length;
        this.savedDraft = [];
        this.redraw();
      } else if (key.startsWith('echo ')) {
        this.finish(line, [key.slice(5)]);
      } else if (Object.hasOwn(commands, key)) {
        this.finish(line, commands[key](this));
      } else {
        this.finish(line, key ? [dim(document.documentElement.lang === 'zh' ? '示例会话 · 输入 help 查看可用命令' : 'Demo session · type help for sample commands')] : []);
      }
    }

    recall(direction) {
      if (direction < 0 && this.historyIndex === this.history.length) this.savedDraft = this.draft.slice();
      this.historyIndex = Math.max(0, Math.min(this.history.length, this.historyIndex + direction));
      this.draft = this.historyIndex === this.history.length ? this.savedDraft.slice() : Array.from(this.history[this.historyIndex]);
      this.cursor = this.draft.length;
      this.redraw();
    }

    paste(text, run = false) {
      if (!this.ready) {
        // A minimized or detached screen can receive text before its first fit.
        this.ready = true;
        this.terminal.writeln(this.started.join('\r\n'));
      }
      const chars = Array.from(clean(text.replace(/\r\n|[\r\n]/g, ' ↵ '))).slice(0, 2000 - this.draft.length);
      this.draft.splice(this.cursor, 0, ...chars);
      this.cursor += chars.length;
      if (run) this.run();
      else this.redraw();
    }

    input(sequence) {
      if (sequence === '\x03') this.finish('^C', []);
      else if (sequence === '\r' || sequence === '\n') this.run();
      else if (sequence === '\x1b[A' || sequence === '\x1b[B') this.recall(sequence.endsWith('A') ? -1 : 1);
      else if (['\x1b[D', '\x1b[C', '\x1b[H', '\x1b[F', '\x1bOH', '\x1bOF', '\x7f', '\x1b[3~', '\x1b', '\x15'].includes(sequence)) {
        if (sequence === '\x1b[D') this.cursor = Math.max(0, this.cursor - 1);
        else if (sequence === '\x1b[C') this.cursor = Math.min(this.draft.length, this.cursor + 1);
        else if (sequence.endsWith('H')) this.cursor = 0;
        else if (sequence.endsWith('F')) this.cursor = this.draft.length;
        else if (sequence === '\x7f' && this.cursor) this.draft.splice(--this.cursor, 1);
        else if (sequence === '\x1b[3~') this.draft.splice(this.cursor, 1);
        else if (sequence === '\x1b' || sequence === '\x15') { this.draft = []; this.cursor = 0; }
        this.redraw();
      } else if (sequence.startsWith('\x1b[200~')) {
        this.paste(sequence.slice(6).replace(/\x1b\[201~$/, ''));
      } else if (!/^[\x00-\x1f]/.test(sequence)) {
        // Soft keyboard snippets can include Enter after the text.
        const parts = sequence.split(/\r\n|[\r\n]/);
        this.paste(parts.shift());
        for (const part of parts) { this.run(); this.paste(part); }
      }
    }
  }

  window.DemoTerminal = DemoTerminal;
})();
