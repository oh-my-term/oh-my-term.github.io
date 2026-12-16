(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const tr = (zh, en) => root.lang === 'zh' ? zh : en;
  const cell = (col, row) => col + ',' + row;
  const place = ({ col, row, colSpan = 1, rowSpan = 1 }) =>
    (row + 1) + ' / ' + (col + 1) + ' / span ' + rowSpan + ' / span ' + colSpan;
  const occupiedCells = slots => {
    const used = new Set();
    for (const slot of slots.values()) {
      const cs = slot.colSpan || 1;
      const rs = slot.rowSpan || 1;
      for (let dc = 0; dc < cs; dc++) {
        for (let dr = 0; dr < rs; dr++) used.add(cell(slot.col + dc, slot.row + dr));
      }
    }
    return used;
  };
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const button = (text, className, action) => {
    const result = make('button', className, text);
    result.type = 'button';
    result.addEventListener('click', action);
    return result;
  };

  function layout(cols, rows, spanRight) {
    const slots = new Map();
    if (spanRight && cols >= 2 && rows >= 2) {
      slots.set('claude', { col: 0, row: 0, colSpan: 1, rowSpan: 1 });
      slots.set('codex', { col: 0, row: 1, colSpan: 1, rowSpan: 1 });
      slots.set('antigravity', { col: 1, row: 0, colSpan: 1, rowSpan: 2 });
    } else {
      ['claude', 'codex', 'antigravity'].forEach((id, index) => slots.set(id, {
        col: Math.floor(index / rows), row: index % rows, colSpan: 1, rowSpan: 1
      }));
    }
    return { cols, rows, slots, columns: Array(cols).fill(1), heights: Array(rows).fill(1), minimized: new Map(), expanded: null };
  }

  class DemoWorkspace {
    constructor() {
      this.grid = document.querySelector('.demo-grid');
      this.sidebar = $('demoSessions');
      this.sessions = new Map();
      this.devices = [
        { id: 'dev', name: 'dev-box', os: 'Linux', version: 'omtc · x86_64' },
        { id: 'build', name: 'build-box', os: 'Linux', version: 'omtc · arm64' },
        { id: 'laptop', name: 'mac-pro', os: 'macOS', version: 'omtc · arm64' }
      ];
      this.layouts = { desktop: layout(2, 2, true), mobile: layout(1, 4, false) };
      const mixed = root.dataset.mixed === 'true';
      if (mixed) {
        this.layouts.desktop.slots = new Map([
          ['codex', { col: 0, row: 0 }], ['claude', { col: 1, row: 0 }],
          ['tests', { col: 0, row: 1 }], ['logs', { col: 1, row: 1 }]
        ]);
      }
      this.layouts.mobile.heights[3] = 0.56;
      this.nextSession = 1;
      this.label = $('demoTarget');
      this.active = mixed ? 'codex' : 'claude';
      this.visible = [];
      if (mixed) {
        this.addSession('codex', 'Codex', 'dev', { agent: true });
        this.addSession('claude', 'Claude Code', 'dev', { agent: true, activity: 'done' });
        this.addSession('tests', ['单元测试', 'Tests'], 'build');
        this.addSession('logs', ['服务日志', 'Logs'], 'dev');
      } else {
        this.addSession('claude', ['Claude Code', 'Claude Code'], 'dev', { activity: 'working' });
        this.addSession('codex', ['Codex', 'Codex'], 'build', { activity: 'done' });
        this.addSession('antigravity', ['Antigravity', 'Antigravity'], 'laptop', { activity: 'working' });
      }
      this.bind();
      this.resizeObserver = new ResizeObserver(() => {
        this.updateDividers();
        this.updateGridLimits();
      });
      this.resizeObserver.observe(this.grid);
      this.modeChanged();
      this.updateInstallExample();
    }

    get layout() { return this.layouts[root.dataset.device]; }
    get split() { return root.dataset.view === 'split'; }
    get activeSession() { return this.sessions.get(this.active); }

    name(session) {
      return Array.isArray(session.name) ? tr(...session.name) : session.name;
    }

    device(id) { return this.devices.find(device => device.id === id); }

    addSession(id, name, deviceId, options = {}) {
      const session = { id, name, deviceId, font: 12, ...options };
      const pane = $('demoPaneTemplate').content.firstElementChild.cloneNode(true);
      pane.dataset.pane = id;
      const title = pane.querySelector('.demo-pane-heading');
      title.querySelector('small').textContent = '[' + this.device(deviceId).name + ']';
      this.grid.append(pane);
      const viewport = pane.querySelector('.demo-viewport');
      session.pane = pane;
      if (session.agent) {
        pane.classList.add('agent-pane');
        viewport.append($(id + 'Sample').content.cloneNode(true));
        viewport.addEventListener('click', event => {
          const action = event.target.closest('[data-choice]');
          if (!action) return;
          const state = action.dataset.choice;
          viewport.querySelectorAll('[data-state]').forEach(item => {
            item.hidden = item.dataset.state !== state;
          });
          viewport.querySelector('[data-state]:not([hidden]) button').focus({ preventScroll: true });
        });
      } else {
        session.screen = new window.DemoTerminal(session, viewport, sequence => {
          if (this.visible.includes(id)) {
            if (this.active !== id) this.select(id);
            this.send(sequence);
          }
        });
      }
      title.addEventListener('click', () => this.select(id));
      title.addEventListener('pointerup', event => {
        if (event.pointerType === 'touch') this.select(id);
      });
      viewport.addEventListener('pointerdown', () => this.select(id));
      pane.querySelector('[data-demo-files]').addEventListener('click', () => {
        const open = $('demoFiles').hidden || this.active !== id;
        this.select(id);
        this.showFiles(open);
      });
      const freezeBtn = pane.querySelector('[data-demo-freeze]');
      if (freezeBtn) {
        freezeBtn.addEventListener('click', () => {
          session.frozen = !session.frozen;
          pane.dataset.frozen = String(session.frozen);
          freezeBtn.setAttribute('aria-pressed', String(session.frozen));
          this.toast(session.frozen ? tr('已暂停该窗格输出，方便回看', 'Output frozen for scrolling') : tr('已恢复实时输出', 'Live output resumed'));
        });
      }
      pane.querySelectorAll('[data-demo-font]').forEach(control => control.addEventListener('click', () => {
        session.font = Math.min(19, Math.max(9, session.font + Number(control.dataset.demoFont)));
        pane.querySelector('output').textContent = session.font + 'px';
        if (session.agent) viewport.style.fontSize = session.font + 'px';
        else session.screen.font(session.font);
      }));
      pane.querySelector('[data-pane-action="minimize"]').addEventListener('click', () => this.removePane(id, true));
      pane.querySelector('[data-pane-action="expand"]').addEventListener('click', () => this.expand(id));
      pane.querySelector('[data-pane-action="close"]').addEventListener('click', () => this.removePane(id, false));
      this.sessions.set(id, session);
      return session;
    }

    modeChanged() {
      this.closePopovers();
      this.sidebarOpen(root.dataset.device === 'desktop' && !this.split);
      this.render();
    }

    sidebarOpen(open) {
      this.sidebar.hidden = !open;
      $('demoSessionToggle').setAttribute('aria-expanded', String(open));
    }

    closePopovers() {
      this.showFiles(false);
      this.minimizedOpen(false);
      this.gridOptionsOpen(false);
    }

    showDialog(id) {
      const dialog = $(id);
      const frame = window.frameElement;
      const host = frame?.ownerDocument.defaultView;
      const viewport = host?.visualViewport;
      if (host) {
        const height = viewport?.height || host.innerHeight;
        dialog.style.setProperty('--demo-dialog-max-height', Math.max(110, height - 88) + 'px');
      }
      dialog.showModal();
      if (!host) return;
      // Native dialogs center inside the iframe, which can be partly offscreen.
      const bounds = dialog.getBoundingClientRect();
      const frameTop = frame.getBoundingClientRect().top + frame.clientTop;
      const headroom = (viewport?.offsetTop || 0) + 67;
      const floor = headroom + (viewport?.height || host.innerHeight) - 79;
      const top = frameTop + bounds.top;
      const bottom = frameTop + bounds.bottom;
      if (top < headroom || bottom > floor) {
        host.scrollBy({ top: top < headroom ? top - headroom : bottom - floor, behavior: 'instant' });
      }
    }

    select(id) {
      if (this.split && !this.layout.slots.has(id)) {
        const target = this.freeCell();
        if (target) this.attach(id, target);
        else this.toast(tr('没有空格。可先收起一个会话。', 'No empty cell. Minimize a session first.'));
        return;
      }
      if (this.layout.expanded && this.split && this.layout.expanded !== id) return;
      if (root.dataset.device === 'mobile') this.sidebarOpen(false);
      if (this.active === id) return;
      this.active = id;
      this.showFiles(false);
      this.updateActive();
    }

    updateActive() {
      const shown = this.split ? (this.layout.expanded ? [this.layout.expanded] : [...this.layout.slots.keys()]) : [this.active];
      if (shown.length && !shown.includes(this.active)) this.active = shown[0];
      this.visible = shown;
      const active = this.activeSession;
      this.label.textContent = shown.length && active ? this.name(active) : '';
      for (const session of this.sessions.values()) {
        session.pane.hidden = !shown.includes(session.id);
        const selected = session.id === this.active && !session.pane.hidden;
        session.pane.dataset.active = String(selected);
        session.pane.querySelector('.demo-pane-heading').setAttribute('aria-pressed', String(selected));
        if (session.agent) continue;
        session.screen.terminal.textarea.tabIndex = selected ? 0 : -1;
        session.screen.terminal.textarea.setAttribute('aria-label', tr('终端', 'Terminal') + ' · ' + this.name(session));
      }
      for (const row of $('demoSessionList').querySelectorAll('[data-session]')) {
        row.setAttribute('aria-pressed', String(row.dataset.session === this.active));
      }
    }

    render() {
      const state = this.layout;
      this.grid.dataset.expanded = String(this.split && !!state.expanded);
      this.grid.classList.toggle('has-split', this.split);
      this.grid.style.gridTemplateColumns = this.split && !state.expanded ? state.columns.map(value => 'minmax(0,' + value + 'fr)').join(' ') : '';
      this.grid.style.gridTemplateRows = this.split && !state.expanded ? state.heights.map(value => 'minmax(0,' + value + 'fr)').join(' ') : '';
      for (const session of this.sessions.values()) {
        const position = state.slots.get(session.id);
        session.pane.style.gridArea = this.split && !state.expanded && position ? place(position) : '1 / 1';
        session.pane.querySelector('.demo-pane-heading > span').textContent = this.name(session);
        const expand = session.pane.querySelector('[data-pane-action="expand"]');
        const expanded = this.split && state.expanded === session.id;
        expand.setAttribute('aria-expanded', String(expanded));
        expand.setAttribute('aria-label', expanded ? tr('恢复会话窗口大小', 'Restore session size') : tr('临时放大会话', 'Enlarge session'));
        expand.querySelector('use').setAttribute('href', expanded ? '#icon-restore' : '#icon-expand');
      }
      for (const element of this.grid.querySelectorAll('.demo-grid-aux')) element.remove();
      if (this.split && !state.expanded) this.populateGrid();
      this.updateActive();
      this.renderSessions();
      this.renderDevices();
      this.updateGridControls();
      $('demoBroadcast').disabled = !this.broadcastTargets().length;
      $('demoMinimized').disabled = !state.minimized.size;
      $('demoMinimizedCount').textContent = state.minimized.size;
      this.renderMinimized();
      this.updateDividers();
    }

    populateGrid() {
      const state = this.layout;
      const occupied = occupiedCells(state.slots);
      const elements = document.createDocumentFragment();
      for (let row = 0; row < state.rows; row++) {
        for (let col = 0; col < state.cols; col++) {
          if (occupied.has(cell(col, row))) continue;
          const empty = button(tr('+ 添加会话', '+ Add session'), 'demo-grid-aux demo-empty-cell', () => this.openPicker({ col, row }));
          empty.dataset.cell = cell(col, row);
          empty.style.gridArea = place({ col, row });
          elements.append(empty);
        }
      }
      for (const [axes, axis, label] of [
        [state.columns, 'column', tr('调整列宽', 'Resize columns')],
        [state.heights, 'row', tr('调整行高', 'Resize rows')]
      ]) {
        for (let index = 0; index < axes.length - 1; index++) {
          const line = make('div', 'demo-grid-aux demo-divider');
          line.tabIndex = 0;
          line.dataset.axis = axis;
          line.dataset.index = index;
          line.setAttribute('role', 'separator');
          line.setAttribute('aria-label', label);
          line.setAttribute('aria-orientation', axis === 'column' ? 'vertical' : 'horizontal');
          line.addEventListener('pointerdown', event => this.startResize(event, line, index, axis));
          line.addEventListener('keydown', event => {
            const direction = axis === 'column' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
            if (direction.includes(event.key)) {
              event.preventDefault();
              this.resizeTracks(axis, index, axes.slice(), direction[0] === event.key ? -16 : 16);
            }
          });
          elements.append(line);
        }
      }
      for (let row = 0; row < state.rows - 1; row++) {
        for (let col = 0; col < state.cols - 1; col++) {
          const cross = make('div', 'demo-grid-aux demo-divider-cross');
          cross.dataset.row = row;
          cross.dataset.col = col;
          cross.setAttribute('aria-hidden', 'true');
          cross.addEventListener('pointerdown', event => this.startResize(event, cross, col, 'both', row));
          elements.append(cross);
        }
      }
      this.grid.append(elements);
    }

    trackLength(axis) {
      const styles = getComputedStyle(this.grid);
      const tracks = axis === 'column' ? styles.gridTemplateColumns : styles.gridTemplateRows;
      return tracks.split(' ').map(parseFloat).filter(Number.isFinite);
    }

    updateDividers() {
      const state = this.layout;
      const seams = { column: [], row: [] };
      const colTracks = this.trackLength('column');
      const gap = parseFloat(getComputedStyle(this.grid).gap) || 0;
      const pad = parseFloat(getComputedStyle(this.grid).paddingTop) || 0;
      for (const axis of ['column', 'row']) {
        const tracks = axis === 'column' ? colTracks : this.trackLength('row');
        let offset = pad + gap / 2;
        for (const divider of this.grid.querySelectorAll('[data-axis="' + axis + '"]')) {
          const idx = Number(divider.dataset.index);
          offset += tracks[idx] || 0;
          divider.style.setProperty('--seam', offset + 'px');
          seams[axis].push(offset);
          if (axis === 'row' && colTracks.length > 1) {
            // Trim horizontal divider so it doesn't cross over a row-spanning pane.
            const spannedCols = new Set();
            for (const slot of state.slots.values()) {
              const rs = slot.rowSpan || 1;
              const cs = slot.colSpan || 1;
              if (slot.row <= idx && slot.row + rs - 1 > idx) {
                for (let c = slot.col; c < slot.col + cs; c++) spannedCols.add(c);
              }
            }
            let firstFree = 0;
            while (firstFree < colTracks.length && spannedCols.has(firstFree)) firstFree++;
            let lastFree = colTracks.length - 1;
            while (lastFree >= 0 && spannedCols.has(lastFree)) lastFree--;
            if (firstFree > lastFree) {
              divider.hidden = true;
            } else {
              divider.hidden = false;
              let startPx = pad;
              for (let c = 0; c < firstFree; c++) startPx += colTracks[c] + gap;
              let endPx = pad;
              for (let c = colTracks.length - 1; c > lastFree; c--) endPx += colTracks[c] + gap;
              divider.style.setProperty('--seam-start', startPx + 'px');
              divider.style.setProperty('--seam-end', endPx + 'px');
            }
          }
          offset += gap;
        }
      }
      for (const cross of this.grid.querySelectorAll('.demo-divider-cross')) {
        cross.style.setProperty('--seam-x', seams.column[Number(cross.dataset.col)] + 'px');
        cross.style.setProperty('--seam-y', seams.row[Number(cross.dataset.row)] + 'px');
      }
    }

    startResize(event, divider, index, axis, row) {
      if (!event.isPrimary || event.button !== 0) return;
      event.preventDefault();
      const columns = this.layout.columns.slice();
      const rows = this.layout.heights.slice();
      divider.setPointerCapture(event.pointerId);
      divider.dataset.dragging = 'true';
      const move = next => {
        if (next.pointerId !== event.pointerId) return;
        if (axis !== 'row') this.resizeTracks('column', index, columns, next.clientX - event.clientX);
        if (axis !== 'column') this.resizeTracks('row', row ?? index, rows, next.clientY - event.clientY);
      };
      const stop = () => {
        divider.removeEventListener('pointermove', move);
        delete divider.dataset.dragging;
      };
      divider.addEventListener('pointermove', move);
      divider.addEventListener('lostpointercapture', stop, { once: true });
    }

    resizeTracks(axis, index, original, delta) {
      const tracks = axis === 'column' ? this.layout.columns : this.layout.heights;
      const totalPixels = this.trackLength(axis).reduce((sum, length) => sum + length, 0);
      if (!totalPixels) return;
      const unitsPerPixel = original.reduce((sum, unit) => sum + unit, 0) / totalPixels;
      const left = original[index];
      const right = original[index + 1];
      const min = Math.min((axis === 'column' ? 98 : 46) * unitsPerPixel, (left + right) * .42);
      const shift = Math.max(min - left, Math.min(right - min, delta * unitsPerPixel));
      tracks[index] = left + shift;
      tracks[index + 1] = right - shift;
      this.grid.style[axis === 'column' ? 'gridTemplateColumns' : 'gridTemplateRows'] =
        tracks.map(value => 'minmax(0,' + value + 'fr)').join(' ');
      this.updateDividers();
    }

    updateGridControls() {
      const state = this.layout;
      for (const [field, value] of [[$('demoColumns'), state.cols], [$('demoRows'), state.rows]]) field.value = value;
      $('demoGridToggle').querySelector('span').textContent = state.cols + ' × ' + state.rows;
      $('demoGridToggle').setAttribute('aria-label', tr('网格大小', 'Grid size') + ' · ' + state.cols + ' × ' + state.rows);
      this.updateGridLimits();
    }

    updateGridLimits() {
      const state = this.layout;
      for (const [input, current, space, min] of [
        [$('demoColumns'), state.cols, this.grid.clientWidth, 128],
        [$('demoRows'), state.rows, this.grid.clientHeight, 54]
      ]) {
        const largest = Math.max(current, Math.floor(space / min));
        for (const option of input.options) option.disabled = Number(option.value) > largest;
      }
    }

    gridOptionsOpen(open) {
      $('demoGridToggle').setAttribute('aria-expanded', String(open));
      $('demoGridOptions').classList.toggle('open', open);
    }

    requestGrid(cols, rows) {
      const state = this.layout;
      const shrink = cols < state.cols || rows < state.rows;
      this.updateGridControls();
      if (!shrink) { this.resizeGrid(state, cols, rows, false); return; }
      this.gridOptionsOpen(false);
      const overflow = Math.max(state.slots.size - cols * rows, 0);
      $('demoGridConfirmMessage').textContent = tr(
        '新布局为 ' + cols + ' 列 × ' + rows + ' 行。会话会重新排列。' + (overflow ? '其中 ' + overflow + ' 个会话将收起，连接保持打开。' : ''),
        'The new grid is ' + cols + ' × ' + rows + '. Sessions will be rearranged.' + (overflow ? ' ' + overflow + ' sessions will be minimized and stay connected.' : '')
      );
      this.pendingGrid = { state, cols, rows };
      this.showDialog('demoGridConfirm');
    }

    resizeGrid(state, cols, rows, shrink) {
      if (shrink) {
        const ordered = [...state.slots].sort(([, a], [, b]) => a.col - b.col || a.row - b.row);
        state.slots.clear();
        ordered.forEach(([id, address], index) => {
          if (index >= cols * rows) state.minimized.set(id, address);
          else state.slots.set(id, { col: Math.floor(index / rows), row: index % rows, colSpan: 1, rowSpan: 1 });
        });
      }
      state.cols = cols;
      state.rows = rows;
      state.columns = Array.from({ length: cols }, (_, i) => state.columns[i] ?? 1);
      state.heights = Array.from({ length: rows }, (_, i) => state.heights[i] ?? 1);
      state.expanded = null;
      this.render();
    }

    freeCell(preferred) {
      const { slots, cols, rows } = this.layout;
      const occupied = occupiedCells(slots);
      if (preferred) {
        const cs = preferred.colSpan || 1;
        const rs = preferred.rowSpan || 1;
        if (preferred.col + cs <= cols && preferred.row + rs <= rows) {
          let fits = true;
          for (let dc = 0; dc < cs; dc++) {
            for (let dr = 0; dr < rs; dr++) {
              if (occupied.has(cell(preferred.col + dc, preferred.row + dr))) fits = false;
            }
          }
          if (fits) return { col: preferred.col, row: preferred.row, colSpan: cs, rowSpan: rs };
        }
        if (preferred.col < cols && preferred.row < rows && !occupied.has(cell(preferred.col, preferred.row))) {
          return { col: preferred.col, row: preferred.row, colSpan: 1, rowSpan: 1 };
        }
      }
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) if (!occupied.has(cell(col, row))) return { col, row, colSpan: 1, rowSpan: 1 };
      }
      return null;
    }

    attach(id, preferred) {
      const target = this.freeCell(preferred);
      if (!target) {
        this.toast(tr('没有空格。可先增加网格或收起一个会话。', 'Add a grid cell or minimize another session first.'));
        return;
      }
      this.layout.minimized.delete(id);
      this.layout.slots.set(id, target);
      this.active = id;
      if (root.dataset.device === 'mobile') this.sidebarOpen(false);
      this.closePopovers();
      this.render();
    }

    removePane(id, minimize) {
      const state = this.layout;
      if (minimize) state.minimized.set(id, state.slots.get(id));
      else state.minimized.delete(id);
      state.slots.delete(id);
      if (state.expanded === id) state.expanded = null;
      this.closePopovers();
      this.render();
    }

    expand(id) {
      this.layout.expanded = this.layout.expanded === id ? null : id;
      this.active = id;
      this.closePopovers();
      this.render();
      this.sessions.get(id).pane.querySelector('[data-pane-action="expand"]').focus({ preventScroll: true });
    }

    minimizedOpen(open) {
      $('demoMinimizedList').hidden = !open;
      $('demoMinimized').setAttribute('aria-expanded', String(open));
    }

    renderMinimized() {
      $('demoMinimizedList').replaceChildren(...[...this.layout.minimized].map(([id, address]) => {
        const row = make('div', 'demo-minimized-row');
        const name = this.name(this.sessions.get(id));
        const restore = button(name + ' ↗', '', () => this.attach(id, address));
        restore.setAttribute('aria-label', tr('恢复 ', 'Restore ') + name);
        const detach = button('×', '', () => this.removePane(id, false));
        detach.setAttribute('aria-label', tr('断开 ', 'Detach ') + name);
        row.append(restore, detach);
        return row;
      }));
    }

    openPicker(position) {
      this.placement = position;
      const available = [...this.sessions.values()].filter(session => !this.layout.slots.has(session.id));
      const rows = available.map(session => {
        const row = button(this.name(session) + ' · ' + this.device(session.deviceId).name, '', () => {
          $('demoSessionPicker').close();
          this.attach(session.id, position);
        });
        if (this.layout.minimized.has(session.id)) row.append(make('small', '', tr('已收起', 'Minimized')));
        return row;
      });
      if (!rows.length) rows.push(make('p', 'demo-modal-hint', tr('现有会话都已显示。你可以新建会话。', 'All existing sessions are visible. You can create a new one.')));
      $('demoPickerList').replaceChildren(...rows);
      this.showDialog('demoSessionPicker');
    }

    showFiles(open) {
      $('demoFiles').hidden = !open;
      $('demoFilesToggle').setAttribute('aria-pressed', String(open));
      for (const session of this.sessions.values()) {
        session.pane.querySelector('[data-demo-files]').setAttribute('aria-expanded', String(open && session.id === this.active));
      }
      if (!open || !this.activeSession) return;
      const itemsBySession = {
        claude: ['src/auth/session.rs', 'src/auth/middleware.rs', 'Cargo.toml'],
        codex: ['tests/retry.rs', 'src/client.rs', 'target/test-report.txt'],
        antigravity: ['src/relay/drain.rs', 'tests/failover.rs', 'deploy/compose.yml']
      };
      const items = itemsBySession[this.active] || ['src/client.rs', 'tests/retry.rs', 'Cargo.toml'];
      $('demoFilePath').textContent = this.activeSession.screen?.directory || '~/workspace/api';
      $('demoFileList').replaceChildren(...items.map(item => make('li', '', item)));
    }

    renderSessions() {
      const query = $('demoSessionSearch').value.toLowerCase().trim();
      const list = [...this.sessions.values()].filter(session => (this.name(session) + ' ' + this.device(session.deviceId).name).toLowerCase().includes(query));
      let lastGroup;
      const elements = [];
      for (const session of list) {
        if (session.group && session.group !== lastGroup) elements.push(make('p', 'demo-session-group', session.group));
        lastGroup = session.group;
        const row = button(this.name(session), 'demo-session', () => this.select(session.id));
        row.dataset.session = session.id;
        if (session.activity) row.dataset.activity = session.activity;
        row.setAttribute('aria-pressed', String(session.id === this.active));
        if (session.activity === 'done') row.append(make('span', 'demo-session-badge', '✓'));
        else if (session.activity === 'working') row.append(make('span', 'demo-session-badge is-work', '●'));
        row.append(make('small', '', this.device(session.deviceId).name));
        elements.push(row);
      }
      $('demoSessionList').replaceChildren(...elements);
      $('demoSessionCount').textContent = list.length;
    }

    renderDevices() {
      const filtered = this.devices.filter(device => device.name.toLowerCase().includes($('demoDeviceSearch').value.toLowerCase().trim()));
      $('demoDeviceList').replaceChildren(...filtered.map(device => {
        const row = button('', 'demo-device', () => this.openNewSession(device.id));
        const data = make('span', 'demo-device-meta');
        data.append(make('strong', '', device.name), make('small', '', device.os + ' · ' + device.version));
        row.append(data);
        return row;
      }));
    }

    tab(button, other) {
      for (const tab of [button, other]) {
        tab.setAttribute('aria-selected', String(tab === button));
        $(tab.getAttribute('aria-controls')).hidden = tab !== button;
      }
    }

    openNewSession(deviceId, position = null) {
      this.placement = position;
      $('demoNewSessionForm').reset();
      $('demoNewSession').querySelector('details').open = false;
      $('demoSessionHint').hidden = true;
      this.selectedDevice = deviceId || this.activeSession?.deviceId || this.devices[0].id;
      this.renderDeviceChoices();
      this.showDialog('demoNewSession');
    }

    renderDeviceChoices() {
      const term = $('demoNewDeviceSearch').value.toLowerCase().trim();
      $('demoDeviceChoices').replaceChildren(...this.devices.filter(device => device.name.toLowerCase().includes(term)).map(device => {
        const caption = make('span', '', device.name);
        const row = button('', 'demo-device', () => {
          this.selectedDevice = device.id;
          for (const item of $('demoDeviceChoices').children) item.setAttribute('aria-pressed', String(item === row));
        });
        row.setAttribute('aria-pressed', String(device.id === this.selectedDevice));
        row.append(caption, make('small', '', device.os));
        return row;
      }));
    }

    createSession(form) {
      const data = new FormData(form);
      const command = data.get('command').trim();
      const target = this.split ? this.freeCell(this.placement) : null;
      const hint = $('demoSessionHint');
      if (!command || (this.split && !target)) {
        hint.hidden = false;
        hint.textContent = !command ? tr('请填写命令。', 'Enter a command.') : tr('分屏已满，请先腾出一个格子。', 'Make room in the Split View grid first.');
        return;
      }
      const number = this.nextSession++;
      const id = 'sample-' + number;
      this.addSession(id, data.get('name').trim() || tr('终端 ', 'Terminal ') + number, this.selectedDevice, {
        directory: data.get('cwd').trim() || '~/workspace/api', group: data.get('group').trim(),
        launch: command, args: data.get('args').trim()
      });
      $('demoNewSession').close();
      if (this.split) this.attach(id, target);
      else {
        this.select(id);
        this.renderSessions();
      }
    }

    updateInstallExample() {
      $('demoInstallExample').textContent = '# ' + $('demoMirror').selectedOptions[0].textContent + '\n' +
        'curl -fsSL "<install-url>" | bash -s -- "<setup-token>"';
      $('demoCopyStatus').textContent = '';
    }

    broadcastTargets() {
      return [...this.layout.slots.keys(), ...this.layout.minimized.keys()]
        .filter(id => !this.sessions.get(id).agent);
    }

    openBroadcast() {
      const title = $('demoBroadcastText');
      title.value = '';
      title.placeholder = tr('输入要发送的内容', 'Text to send');
      const targets = this.broadcastTargets();
      $('demoBroadcastTargets').replaceChildren(...targets.map(id => {
        const session = this.sessions.get(id);
        const label = make('label', 'demo-broadcast-target');
        const check = make('input', '');
        check.type = 'checkbox';
        check.value = id;
        check.checked = this.layout.slots.has(id);
        label.append(check, make('span', '', this.name(session) + ' · ' + this.device(session.deviceId).name));
        if (!check.checked) label.append(make('small', '', tr('已收起', 'Minimized')));
        return label;
      }));
      this.updateBroadcast();
      this.showDialog('demoBroadcastDialog');
    }

    updateBroadcast() {
      const targets = [...$('demoBroadcastTargets').querySelectorAll('input')];
      const excluded = targets.filter(target => !target.checked && this.layout.minimized.has(target.value)).length;
      $('demoBroadcastSend').disabled = !$('demoBroadcastText').value.trim() || !targets.some(target => target.checked);
      $('demoBroadcastWarning').hidden = !excluded;
      $('demoBroadcastWarning').textContent = tr('将跳过未勾选的 ' + excluded + ' 个已收起会话。', 'This message will skip ' + excluded + ' minimized session' + (excluded === 1 ? '.' : 's.'));
    }

    send(sequence) {
      if (this.visible.length && this.activeSession) this.activeSession.screen?.input(sequence);
    }

    toast(message) {
      const toast = $('demoToast');
      toast.textContent = message;
      toast.hidden = false;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
    }

    bind() {
      const listen = (id, event, listener) => $(id).addEventListener(event, listener);
      listen('demoSessionToggle', 'click', () => {
        this.closePopovers();
        this.sidebarOpen(this.sidebar.hidden);
      });
      const renameBtn = $('demoRenameSplit');
      if (renameBtn) {
        const names = [
          ['发布工作区', 'Release workspace'],
          ['联调与测试', 'Debug & test'],
          ['上线值守', 'Deploy watch']
        ];
        let nameIdx = 0;
        renameBtn.addEventListener('click', () => {
          nameIdx = (nameIdx + 1) % names.length;
          const title = $('demoSplitTitle');
          if (title) {
            const zh = title.querySelector('.l-zh');
            const en = title.querySelector('.l-en');
            if (zh) zh.textContent = names[nameIdx][0];
            if (en) en.textContent = names[nameIdx][1];
          }
          this.toast(tr('已切换布局名称：' + names[nameIdx][0], 'Renamed layout: ' + names[nameIdx][1]));
        });
      }
      listen('demoSessionSearch', 'input', () => this.renderSessions());
      listen('demoDeviceSearch', 'input', () => this.renderDevices());
      listen('demoNewDeviceSearch', 'input', () => this.renderDeviceChoices());
      listen('demoSessionsTab', 'click', () => this.tab($('demoSessionsTab'), $('demoDevicesTab')));
      listen('demoDevicesTab', 'click', () => this.tab($('demoDevicesTab'), $('demoSessionsTab')));
      listen('demoAddSession', 'click', () => this.openNewSession());
      listen('demoAddDevice', 'click', () => {
        $('demoDeviceForm').reset();
        this.updateInstallExample();
        this.showDialog('demoNewDevice');
      });
      listen('demoSshTab', 'click', () => this.tab($('demoSshTab'), $('demoCopyTab')));
      listen('demoCopyTab', 'click', () => this.tab($('demoCopyTab'), $('demoSshTab')));
      listen('demoMirror', 'change', () => this.updateInstallExample());
      listen('demoCopyExample', 'click', async () => {
        const sample = $('demoInstallExample');
        const status = $('demoCopyStatus');
        try {
          await navigator.clipboard.writeText(sample.textContent);
          status.textContent = tr('已复制', 'Copied');
        } catch {
          const selection = document.getSelection();
          selection.selectAllChildren(sample);
          status.textContent = tr('已选中示例', 'Example selected');
        }
      });
      listen('demoDeviceForm', 'submit', event => {
        event.preventDefault();
        const name = new FormData(event.currentTarget).get('name').trim();
        if (!name) return;
        this.devices.push({ id: 'device-' + this.devices.length, name, os: 'Linux', version: tr('示例设备', 'Sample device') });
        this.renderDevices();
        $('demoNewDevice').close();
        this.toast(tr('已添加示例设备', 'Sample device added'));
      });
      listen('demoPickerNew', 'click', () => {
        const position = this.placement;
        $('demoSessionPicker').close();
        this.openNewSession(undefined, position);
      });
      listen('demoNewSessionForm', 'submit', event => {
        event.preventDefault();
        this.createSession(event.currentTarget);
      });
      listen('demoGridToggle', 'click', () => this.gridOptionsOpen($('demoGridToggle').getAttribute('aria-expanded') === 'false'));
      for (const [id, initial] of [['demoColumns', 2], ['demoRows', 2]]) {
        const select = $(id);
        select.replaceChildren(...Array.from({ length: 6 }, (_, i) => new Option(String(i + 1), String(i + 1))));
        select.value = initial;
        select.addEventListener('change', () => this.requestGrid(Number($('demoColumns').value), Number($('demoRows').value)));
      }
      listen('demoGridConfirm', 'submit', event => {
        event.preventDefault();
        const change = this.pendingGrid;
        this.pendingGrid = null;
        $('demoGridConfirm').close();
        if (change && event.submitter?.value === 'shrink') this.resizeGrid(change.state, change.cols, change.rows, true);
      });
      listen('demoGridConfirm', 'cancel', () => { this.pendingGrid = null; });
      listen('demoMinimized', 'click', () => this.minimizedOpen($('demoMinimizedList').hidden));
      listen('demoFilesToggle', 'click', () => {
        if (root.dataset.device === 'mobile') this.sidebarOpen(false);
        this.showFiles($('demoFiles').hidden);
      });
      listen('demoBroadcast', 'click', () => this.openBroadcast());
      listen('demoBroadcastForm', 'input', () => this.updateBroadcast());
      listen('demoBroadcastText', 'keydown', event => {
        if (event.key === 'Enter' && !event.isComposing && (event.ctrlKey || event.metaKey || event.altKey)) {
          event.preventDefault();
          if (!$('demoBroadcastSend').disabled) $('demoBroadcastForm').requestSubmit();
        }
      });
      listen('demoBroadcastForm', 'submit', event => {
        event.preventDefault();
        const targets = [...$('demoBroadcastTargets').querySelectorAll('input:checked')];
        const text = $('demoBroadcastText').value;
        if (!text.trim() || !targets.length) return;
        for (const target of targets) this.sessions.get(target.value).screen.paste(text, $('demoVibe').checked);
        $('demoBroadcastDialog').close();
        this.toast(tr('已发送到 ' + targets.length + ' 个会话', 'Sent to ' + targets.length + ' session' + (targets.length === 1 ? '' : 's')));
      });
      document.querySelectorAll('[data-demo-close]').forEach(control => control.addEventListener('click', () => control.closest('dialog').close()));
      document.addEventListener('click', event => {
        if (!event.target.closest('#demoMinimizedList, #demoMinimized')) this.minimizedOpen(false);
        if (!event.target.closest('.demo-grid-controls')) this.gridOptionsOpen(false);
      });
      document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
        if (!$('demoMinimizedList').hidden) this.minimizedOpen(false);
        else if ($('demoGridOptions').classList.contains('open')) this.gridOptionsOpen(false);
      });
    }
  }

  window.DemoWorkspace = DemoWorkspace;
})();
