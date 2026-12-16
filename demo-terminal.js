(function () {
  'use strict';

  const palette = {
    dark: { background: '#0c0e14', foreground: '#e0e6ef', cursor: '#64e6a2', cursorAccent: '#0c0e14',
      selectionBackground: '#24354c', black: '#64748b', red: '#ff7283', green: '#64e6a2',
      yellow: '#ffb454', cyan: '#78b8ff', brightBlack: '#8794a6' },
    light: { background: '#f3f5f4', foreground: '#202e27', cursor: '#167447', cursorAccent: '#f3f5f4',
      selectionBackground: '#cde5d6', black: '#52665a', red: '#b4233c', green: '#167447',
      yellow: '#9a5a00', cyan: '#2168a5', brightBlack: '#5e7167' }
  };

  const ansi = (code, text) => '\x1b[' + code + 'm' + text + '\x1b[0m';
  const ok = text => ansi(32, text);
  const info = text => ansi(36, text);
  const dim = text => ansi(90, text);
  const warn = text => ansi(33, text);
  const bold = text => ansi(1, text);
  const coral = text => '\x1b[38;2;215;119;87m' + text + '\x1b[0m';
  const gblue = text => '\x1b[38;2;66;133;244;1m' + text + '\x1b[0m';
  const orangeBar = '\x1b[38;2;242;146;46m┃\x1b[0m';
  const rule = cols => dim('─'.repeat(Math.max(12, Math.min(cols - 1, 64))));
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

  const agyLogo = [
    '    \x1b[38;2;219;177;49m▄\x1b[38;2;242;146;46;48;2;246;145;46m▀\x1b[38;2;240;114;54;48;2;243;115;55m▀\x1b[38;2;240;88;59;49m▄\x1b[0m',
    '   \x1b[38;2;158;195;69;48;2;134;198;78m▀\x1b[38;2;181;180;62;48;2;117;180;94m▀\x1b[38;2;226;153;61;48;2;204;149;77m▀\x1b[38;2;246;122;52;48;2;239;121;71m▀\x1b[38;2;248;106;53;48;2;225;102;82m▀\x1b[38;2;239;84;66;48;2;225;79;89m▀\x1b[0m',
    '  \x1b[38;2;124;194;81;48;2;128;198;84m▀\x1b[38;2;113;194;92;48;2;84;184;129m▀\x1b[38;2;92;169;143;48;2;64;151;222m▀\x1b[38;2;92;145;179;49m▀\x1b[38;2;131;115;176m▀\x1b[38;2;116;111;195;48;2;74;126;228m▀\x1b[38;2;153;93;168;48;2;112;110;206m▀\x1b[38;2;156;91;151;48;2;143;100;180m▀\x1b[0m',
    ' \x1b[38;2;109;198;148m▄\x1b[38;2;97;195;125;48;2;98;186;213m▀\x1b[38;2;67;174;171;48;2;71;168;220m▀\x1b[0m    \x1b[38;2;74;128;234;48;2;61;137;251m▀\x1b[38;2;108;115;216;48;2;74;129;240m▀\x1b[38;2;101;121;225;49m▄\x1b[0m',
    '\x1b[38;2;103;185;244m▄\x1b[38;2;107;199;163;48;2;100;182;246m▀\x1b[38;2;100;182;246;49m▀\x1b[0m      \x1b[38;2;56;134;251m▀\x1b[38;2;72;129;244;48;2;56;131;249m▀\x1b[38;2;61;133;252;49m▄\x1b[0m'
  ];

  const initial = {
    tests: () => [
      ok('$ ') + 'cargo test',
      info('   Compiling ') + 'api v0.8.2',
      dim('    Finished test profile in 1.24s'),
      '',
      ...testResults,
      ''
    ],
    logs: () => [
      ok('$ ') + 'tail -n 6 app.log',
      ...timeline,
      '11:42:08  ' + ok('INFO') + '  GET /api/items 200',
      '11:42:09  ' + ok('INFO') + '  GET /ready 200',
      ''
    ],
    claude: cols => [
      '\x1b[38;2;215;119;87m ▐\x1b[48;2;0;0;0m▛\x1b[49m███\x1b[48;2;0;0;0m▛\x1b[49m█\x1b[0m  ' + bold('Claude Code') + ' ' + dim('v2.1'),
      '\x1b[38;2;215;119;87m▝▜██████▀\x1b[0m  ' + dim('Opus 4.6 · high effort'),
      '\x1b[38;2;215;119;87m ▝▝   ▝▝\x1b[0m   ' + dim('~/workspace/api'),
      '',
      info('⏺') + ' Edit' + dim('(src/auth.rs) ') + ok('+18') + ' ' + ansi(31, '-6'),
      coral('✻ Pondering…') + dim(' (esc to interrupt)'),
      rule(cols)
    ],
    codex: cols => [
      info('>_') + ' ' + bold('OpenAI Codex') + ' ' + dim('(v0.170)'),
      '   ' + dim('~/workspace/api'),
      '',
      dim('•') + ' Edited ' + bold('tests/retry.rs'),
      ok('✓') + ' ' + dim('cargo test:') + ' ' + ok('24 passed; 0 failed'),
      dim('/review · /model · /status'),
      rule(cols)
    ],
    antigravity: cols => [
      agyLogo[0] + '      ' + gblue('Antigravity CLI') + ' ' + dim('1.5'),
      agyLogo[1] + '     ' + dim('dev@example.com'),
      agyLogo[2] + '    ' + dim('Gemini 4 Neon (High)'),
      agyLogo[3] + '   ' + dim('~/workspace/api'),
      agyLogo[4],
      '',
      orangeBar + ' ' + bold('Migrate relay & verify failover'),
      orangeBar + ' ' + ok('✓') + ' Inspect relay reconnect path',
      orangeBar + ' ' + ok('✓') + ' Patch graceful drain timeout',
      orangeBar + ' ' + warn('●') + ' Run cross-node failover tests',
      '',
      info('⏺') + ' Edit' + dim('(src/relay/drain.rs) ') + ok('+24') + ' ' + ansi(31, '-9'),
      info('⏺') + ' Run' + dim('(cargo test --test failover)'),
      dim('  ⎿ ') + ok('14 passed · 0 failed') + dim(' (1.8s)'),
      '',
      rule(cols)
    ]
  };
  const compact = {
    tests: () => [
      ok('$ ') + 'cargo test', info('Compiling api'), '', 'running 24 tests',
      'timeout ... ' + ok('ok'), 'retries ... ' + ok('ok'), '', ok('24 passed'), ok('0 failed')
    ],
    logs: () => [
      ok('$ ') + 'tail app.log', '',
      ok('INFO') + ' API ready', ok('INFO') + ' GET /health', '  200 OK',
      warn('WARN') + ' Timeout', info('Retrying...'), ok('INFO') + ' 200 OK'
    ],
    claude: () => [coral('▐▛██▛█') + ' ' + bold('Claude Code') + ' ' + coral('✻ Pondering…')],
    codex: () => [info('>_') + ' ' + bold('OpenAI Codex') + ' ' + ok('✓ 24 passed')],
    antigravity: () => [gblue('▲ Antigravity CLI') + ' ' + ok('✓ 14 passed') + ' ' + warn('● verifying…')]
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
      this.directory = clean(session.directory || path);
      this.id = session.id;
      this.prompt = session.id === 'claude' ? '❯ ' : (session.id === 'codex' ? '› ' : (session.id === 'antigravity' ? '> ' : '$ '));
      this.promptStyled = session.id === 'claude' ? bold('❯ ')
        : (session.id === 'codex' ? bold('› ')
        : (session.id === 'antigravity' ? gblue('> ') : ok('$ ')));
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
      const started = initial[session.id] || (() => [dim(this.directory), '$ ' + clean([session.launch, session.args].filter(Boolean).join(' ')), '']);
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
      const useCompact = !!compact[this.id] && (this.terminal.rows <= 5 ||
        (this.terminal.cols < 38 && (this.id === 'tests' || this.id === 'logs')));
      if (!this.ready) {
        this.ready = true;
        this.isCompact = useCompact;
        const lines = useCompact ? compact[this.id](this.terminal.cols) : this.started(this.terminal.cols);
        this.terminal.writeln(lines.join('\r\n'));
        this.redraw();
      } else if (this.isCompact !== useCompact && !this.history.length && !this.draft.length) {
        this.isCompact = useCompact;
        this.terminal.write('\x1b[2J\x1b[H');
        const lines = useCompact ? compact[this.id](this.terminal.cols) : this.started(this.terminal.cols);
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
      this.terminal.write('\r\x1b[2K' + this.promptStyled + before + '\x1b7' + after + '\x1b8');
    }

    finish(text, output) {
      if (!this.ready) return;
      this.terminal.write('\r\x1b[2K' + this.promptStyled + text + '\r\n');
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
        this.terminal.writeln(this.started(this.terminal.cols).join('\r\n'));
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
