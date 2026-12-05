(function () {
  'use strict';

  var STORAGE_THEME = 'go-visual-guide-theme';
  var STORAGE_EXPLORED = 'go-visual-guide-explored';
  var STORAGE_CURRENT = 'go-visual-guide-current';
  var STORAGE_LEVEL = 'go-visual-guide-level';
  var STORAGE_SIDEBAR_W = 'go-visual-guide-sidebar-w';
  var STORAGE_RAIL_W = 'go-visual-guide-rail-w';
  var AUTO_PLAY_MS = 2800;

  var DEFAULT_SIDEBAR_W = 280;
  var MIN_SIDEBAR_W = 220;
  var MAX_SIDEBAR_W = 440;
  var DEFAULT_RAIL_W = 440;
  var MIN_RAIL_W = 300;
  var MAX_RAIL_W = 700;
  var MIN_SHEET_W = 320;
  var RESIZERS_TOTAL_W = 12;

  var concepts = Array.isArray(window.GO_CONCEPTS) ? window.GO_CONCEPTS : [];

  var VALID_TRACKS = new Set(['All', 'Core', 'Advanced', 'Pro', 'DSA', 'Project']);

  var state = {
    currentId: concepts.length ? concepts[0].id : null,
    stepIndex: 0,
    playing: false,
    playTimer: null,
    search: '',
    level: 'All',
    category: 'All',
    consoleOpen: false,
    activeFilePath: null,
    collapsedExplorerFolders: new Set(),
    activeWalkthroughIdx: null,
    highlightedLines: new Set(),
    exploredIds: loadExplored(),
    collapsedCategories: new Set(),
    sidebarWidth: DEFAULT_SIDEBAR_W,
    railWidth: DEFAULT_RAIL_W
  };

  function getConceptLevel(concept) {
    if (!concept) return 'Core';
    if (concept.level === 'Advanced' || concept.level === 'Pro' || concept.level === 'DSA' || concept.level === 'Project') {
      return concept.level;
    }
    return 'Core';
  }

  function getConceptsForLevel(level) {
    if (!level || level === 'All') return concepts;
    return concepts.filter(function (c) { return getConceptLevel(c) === level; });
  }

  // Restore last viewed concept or URL hash
  function resolveInitialConcept() {
    if (!concepts.length) return;
    try {
      var savedLevel = localStorage.getItem(STORAGE_LEVEL);
      if (VALID_TRACKS.has(savedLevel)) {
        state.level = savedLevel;
      }
    } catch (e) {}

    var hashId = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
    if (hashId && concepts.some(function (c) { return c.id === hashId; })) {
      state.currentId = hashId;
      return;
    }
    try {
      var savedId = localStorage.getItem(STORAGE_CURRENT);
      if (savedId && concepts.some(function (c) { return c.id === savedId; })) {
        state.currentId = savedId;
      }
    } catch (e) {}
  }

  function loadExplored() {
    try {
      var raw = localStorage.getItem(STORAGE_EXPLORED);
      if (!raw) return new Set();
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function saveExplored() {
    try {
      localStorage.setItem(STORAGE_EXPLORED, JSON.stringify(Array.from(state.exploredIds)));
    } catch (e) {}
  }

  function saveCurrentId(id) {
    try {
      localStorage.setItem(STORAGE_CURRENT, id);
    } catch (e) {}
  }

  // DOM helpers
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCategories() {
    var seen = new Set();
    var list = ['All'];
    getConceptsForLevel(state.level).forEach(function (c) {
      if (c.category && !seen.has(c.category)) {
        seen.add(c.category);
        list.push(c.category);
      }
    });
    return list;
  }

  function getFilteredConcepts() {
    var query = state.search.trim().toLowerCase();
    return getConceptsForLevel(state.level).filter(function (c) {
      var catOk = state.category === 'All' || c.category === state.category;
      if (!catOk) return false;
      if (!query) return true;
      var haystack = [
        c.number,
        c.title,
        c.category,
        getConceptLevel(c),
        c.tagline,
        (c.explanation || []).map(function (e) { return e.heading + ' ' + e.body; }).join(' '),
        (c.keyTakeaways || []).join(' ')
      ].join(' ').toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
  }

  function getTrackNavList() {
    var scoped = getConceptsForLevel(state.level);
    if (scoped.some(function (c) { return c.id === state.currentId; })) {
      return scoped;
    }
    return concepts;
  }

  function getCurrentConcept() {
    return concepts.find(function (c) { return c.id === state.currentId; }) || concepts[0] || null;
  }

  // =========================================================================
  // Theme Toggle
  // =========================================================================

  function updateThemeUI() {
    var theme = document.documentElement.getAttribute('data-theme') || 'light';
    var isDark = theme === 'dark';
    var iconEl = $('theme-icon');
    var labelEl = $('theme-label');
    var btnEl = $('theme-toggle');

    if (iconEl) {
      iconEl.innerHTML = isDark
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    }
    if (labelEl) {
      labelEl.textContent = isDark ? 'Light' : 'Dark';
    }
    if (btnEl) {
      btnEl.setAttribute('aria-pressed', String(isDark));
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_THEME, next);
    } catch (e) {}
    updateThemeUI();
  }

  // =========================================================================
  // Go Syntax Tokenizer (non-destructive, preserves whitespace & copyability)
  // =========================================================================

  var GO_KEYWORDS = new Set([
    'break', 'case', 'chan', 'const', 'continue', 'default', 'defer',
    'else', 'fallthrough', 'for', 'func', 'go', 'goto', 'if', 'import',
    'interface', 'map', 'package', 'range', 'return', 'select', 'struct',
    'switch', 'type', 'var'
  ]);

  var GO_TYPES_AND_CONSTS = new Set([
    'any', 'bool', 'byte', 'comparable', 'complex64', 'complex128', 'error',
    'float32', 'float64', 'int', 'int8', 'int16', 'int32', 'int64', 'rune',
    'string', 'uint', 'uint8', 'uint16', 'uint32', 'uint64', 'uintptr',
    'true', 'false', 'iota', 'nil'
  ]);

  var GO_BUILTINS = new Set([
    'append', 'cap', 'clear', 'close', 'complex', 'copy', 'delete', 'imag',
    'len', 'make', 'max', 'min', 'new', 'panic', 'print', 'println', 'real', 'recover'
  ]);

  function highlightGoLine(line, inBlockComment) {
    var out = '';
    var i = 0;
    var n = line.length;

    while (i < n) {
      if (inBlockComment) {
        var endIdx = line.indexOf('*/', i);
        if (endIdx === -1) {
          out += '<span class="tok-cmt">' + escapeHtml(line.slice(i)) + '</span>';
          return { html: out, inBlockComment: true };
        }
        out += '<span class="tok-cmt">' + escapeHtml(line.slice(i, endIdx + 2)) + '</span>';
        i = endIdx + 2;
        inBlockComment = false;
        continue;
      }

      // Line comment
      if (line[i] === '/' && line[i + 1] === '/') {
        out += '<span class="tok-cmt">' + escapeHtml(line.slice(i)) + '</span>';
        break;
      }

      // Block comment start
      if (line[i] === '/' && line[i + 1] === '*') {
        var closeIdx = line.indexOf('*/', i + 2);
        if (closeIdx === -1) {
          out += '<span class="tok-cmt">' + escapeHtml(line.slice(i)) + '</span>';
          return { html: out, inBlockComment: true };
        }
        out += '<span class="tok-cmt">' + escapeHtml(line.slice(i, closeIdx + 2)) + '</span>';
        i = closeIdx + 2;
        continue;
      }

      // Strings ("...", `...`, '...')
      var ch = line[i];
      if (ch === '"' || ch === '`' || ch === '\'') {
        var quote = ch;
        var j = i + 1;
        while (j < n) {
          if (quote !== '`' && line[j] === '\\') {
            j += 2;
            continue;
          }
          if (line[j] === quote) {
            j++;
            break;
          }
          j++;
        }
        out += '<span class="tok-str">' + escapeHtml(line.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
        var k = i;
        while (k < n && /[0-9a-fA-FxXoObB._]/.test(line[k])) {
          k++;
        }
        out += '<span class="tok-num">' + escapeHtml(line.slice(i, k)) + '</span>';
        i = k;
        continue;
      }

      // Identifiers / keywords
      if (/[A-Za-z_]/.test(ch)) {
        var m = i + 1;
        while (m < n && /[A-Za-z0-9_]/.test(line[m])) {
          m++;
        }
        var word = line.slice(i, m);
        var nextNonSpace = line.slice(m).match(/^\s*(.)/);
        var nextChar = nextNonSpace ? nextNonSpace[1] : '';

        if (GO_KEYWORDS.has(word)) {
          out += '<span class="tok-kw">' + escapeHtml(word) + '</span>';
        } else if (GO_TYPES_AND_CONSTS.has(word)) {
          out += '<span class="tok-type">' + escapeHtml(word) + '</span>';
        } else if (GO_BUILTINS.has(word) || nextChar === '(') {
          out += '<span class="tok-fn">' + escapeHtml(word) + '</span>';
        } else if (nextChar === '.') {
          out += '<span class="tok-pkg">' + escapeHtml(word) + '</span>';
        } else {
          out += escapeHtml(word);
        }
        i = m;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }

    return { html: out, inBlockComment: inBlockComment };
  }

  function highlightGoSource(source) {
    var lines = String(source || '').replace(/\r\n/g, '\n').split('\n');
    var inBlockComment = false;
    return lines.map(function (line) {
      var res = highlightGoLine(line, inBlockComment);
      inBlockComment = res.inBlockComment;
      return res.html || ' ';
    });
  }

  function highlightGoModSource(source) {
    var lines = String(source || '').replace(/\r\n/g, '\n').split('\n');
    return lines.map(function (line) {
      if (!line) return ' ';
      var commentIdx = line.indexOf('//');
      var codePart = commentIdx === -1 ? line : line.slice(0, commentIdx);
      var cmtPart = commentIdx === -1 ? '' : line.slice(commentIdx);
      var html = escapeHtml(codePart).replace(/\b(module|go|require|replace|exclude|retract)\b/g, '<span class="tok-kw">$1</span>');
      html = html.replace(/\b(v\d+\.\d+\.\d+(?:[-+][^\s]+)?|\d+\.\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
      if (cmtPart) {
        html += '<span class="tok-cmt">' + escapeHtml(cmtPart) + '</span>';
      }
      return html || ' ';
    });
  }

  function highlightSourceByFilename(filename, source) {
    var lower = String(filename || '').toLowerCase();
    if (lower.endsWith('.go')) return highlightGoSource(source);
    if (lower === 'go.mod' || lower.endsWith('/go.mod')) return highlightGoModSource(source);
    return String(source || '').replace(/\r\n/g, '\n').split('\n').map(function (l) {
      return escapeHtml(l) || ' ';
    });
  }

  // Parse walkthrough line specs cleanly ("1-4", "3", [1, 4], "5–8", "2, 4-6")
  function parseLineSpec(spec) {
    var set = new Set();
    if (typeof spec === 'number' && !isNaN(spec)) {
      set.add(spec);
      return set;
    }
    if (Array.isArray(spec)) {
      if (spec.length === 2 && typeof spec[0] === 'number' && typeof spec[1] === 'number' && spec[1] >= spec[0]) {
        for (var r = spec[0]; r <= spec[1]; r++) set.add(r);
      } else {
        spec.forEach(function (v) {
          var n = parseInt(v, 10);
          if (!isNaN(n)) set.add(n);
        });
      }
      return set;
    }
    var parts = String(spec || '').replace(/[–—]/g, '-').split(',');
    parts.forEach(function (part) {
      var trimmed = part.trim();
      if (!trimmed) return;
      var range = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);
      if (range) {
        var start = parseInt(range[1], 10);
        var end = parseInt(range[2], 10);
        for (var idx = Math.min(start, end); idx <= Math.max(start, end); idx++) {
          set.add(idx);
        }
      } else {
        var single = parseInt(trimmed.replace(/^L/i, ''), 10);
        if (!isNaN(single)) set.add(single);
      }
    });
    return set;
  }

  function formatLineLabel(spec) {
    if (typeof spec === 'number') return 'L' + spec;
    if (Array.isArray(spec)) {
      if (spec.length === 2) return 'L' + spec[0] + '–' + spec[1];
      return 'L' + spec.join(',');
    }
    var s = String(spec || '').trim();
    if (!s) return 'Line';
    return /^L/i.test(s) ? s : 'L' + s.replace(/-/g, '–');
  }

  // =========================================================================
  // Auto-play Controls
  // =========================================================================

  function stopPlayback() {
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
    state.playing = false;
    updatePlayButton();
  }

  function startPlayback() {
    var concept = getCurrentConcept();
    if (!concept || !concept.visual || !concept.visual.steps || concept.visual.steps.length <= 1) return;
    stopPlayback();
    state.playing = true;
    updatePlayButton();
    state.playTimer = setInterval(function () {
      var c = getCurrentConcept();
      var total = c && c.visual && c.visual.steps ? c.visual.steps.length : 0;
      if (total <= 1) {
        stopPlayback();
        return;
      }
      state.stepIndex = (state.stepIndex + 1) % total;
      renderStage();
    }, AUTO_PLAY_MS);
  }

  function togglePlayback() {
    if (state.playing) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  function updatePlayButton() {
    var btn = $('play-pause-btn');
    var icon = $('play-pause-icon');
    var label = $('play-pause-label');
    if (!btn || !icon || !label) return;

    btn.classList.toggle('is-on', state.playing);
    btn.setAttribute('aria-pressed', String(state.playing));
    label.textContent = state.playing ? 'Pause' : 'Play';
    icon.innerHTML = state.playing
      ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>'
      : '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
  }

  // =========================================================================
  // Render Sidebar, Category Filters, Progress
  // =========================================================================

  function renderTrackSwitchers() {
    var buttons = document.querySelectorAll('.track-btn[data-track]');
    buttons.forEach(function (btn) {
      var track = btn.getAttribute('data-track');
      var active = track === state.level;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    var countEl = $('track-summary-count');
    if (countEl) {
      var scoped = getConceptsForLevel(state.level);
      countEl.textContent = scoped.length + (scoped.length === 1 ? ' concept' : ' concepts');
    }
  }

  function setTrack(level) {
    if (!VALID_TRACKS.has(level)) return;
    state.level = level;
    try {
      localStorage.setItem(STORAGE_LEVEL, level);
    } catch (e) {}

    var validCategories = getCategories();
    if (validCategories.indexOf(state.category) === -1) {
      state.category = 'All';
    }

    var current = getCurrentConcept();
    var scoped = getConceptsForLevel(state.level);
    if (current && scoped.length && !scoped.some(function (c) { return c.id === current.id; })) {
      var filtered = getFilteredConcepts();
      var target = filtered[0] || scoped[0];
      if (target) {
        selectConcept(target.id);
      }
    }

    renderTrackSwitchers();
    renderCategoryFilters();
    renderSidebarNav();
    renderProgress();
    renderConcept();
  }

  function renderCategoryFilters() {
    var container = $('category-filters');
    if (!container) return;
    var categories = getCategories();
    if (categories.indexOf(state.category) === -1) {
      state.category = 'All';
    }
    container.innerHTML = '';

    categories.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (state.category === cat ? ' is-active' : '');
      btn.textContent = cat;
      btn.addEventListener('click', function () {
        state.category = cat;
        renderCategoryFilters();
        renderSidebarNav();
      });
      container.appendChild(btn);
    });
  }

  function renderCategoryGroups(nav, list, folderOffset) {
    var groups = [];
    var groupMap = new Map();
    list.forEach(function (c) {
      var cat = c.category || 'Core Go';
      if (!groupMap.has(cat)) {
        var entry = { category: cat, items: [] };
        groupMap.set(cat, entry);
        groups.push(entry);
      }
      groupMap.get(cat).items.push(c);
    });

    groups.forEach(function (group, groupIdx) {
      var section = document.createElement('section');
      section.className = 'mod-group';

      var isCollapsed = state.collapsedCategories.has(group.category) && !state.search.trim();

      var headBtn = document.createElement('button');
      headBtn.type = 'button';
      headBtn.className = 'mod__head';
      headBtn.setAttribute('aria-expanded', String(!isCollapsed));
      headBtn.innerHTML =
        '<span class="mod__title-wrap">' +
          '<span class="mod__folder mod__folder--' + ((groupIdx + folderOffset) % 5) + '">' + (isCollapsed ? '+' : '▾') + '</span>' +
          '<span class="mod__name">' + escapeHtml(group.category) + '</span>' +
        '</span>' +
        '<span class="mod__count">' + group.items.length + '</span>';

      headBtn.addEventListener('click', function () {
        if (state.collapsedCategories.has(group.category)) {
          state.collapsedCategories.delete(group.category);
        } else {
          state.collapsedCategories.add(group.category);
        }
        renderSidebarNav();
      });

      section.appendChild(headBtn);

      if (!isCollapsed) {
        var listEl = document.createElement('div');
        listEl.className = 'mod__list';

        group.items.forEach(function (concept) {
          var isCurrent = concept.id === state.currentId;
          var isExplored = state.exploredIds.has(concept.id);
          var level = getConceptLevel(concept);
          var badgeHtml = '';
          if (level === 'Advanced') {
            badgeHtml = '<span class="track-item-pill">ADV</span>';
          } else if (level === 'Pro') {
            badgeHtml = '<span class="track-item-pill track-item-pill--pro">PRO</span>';
          } else if (level === 'DSA') {
            badgeHtml = '<span class="track-item-pill track-item-pill--dsa">DSA</span>';
          } else if (level === 'Project') {
            badgeHtml = '<span class="track-item-pill track-item-pill--proj">PROJ</span>';
          }

          var itemBtn = document.createElement('button');
          itemBtn.type = 'button';
          itemBtn.className = 'lesson-item' + (isCurrent ? ' is-current' : '') + (isExplored ? ' is-explored' : '');
          itemBtn.setAttribute('data-concept-id', concept.id);
          if (isCurrent) itemBtn.setAttribute('aria-current', 'page');

          itemBtn.innerHTML =
            '<span class="lesson-item__main">' +
              '<span class="lesson-item__num">' + escapeHtml(concept.number) + '</span>' +
              '<span class="lesson-item__title">' + escapeHtml(concept.title) + badgeHtml + '</span>' +
            '</span>' +
            '<span class="lesson-item__check" aria-hidden="true">' + (isExplored ? '✓' : '') + '</span>';

          itemBtn.addEventListener('click', function () {
            selectConcept(concept.id);
            closeMobileSidebar();
          });

          listEl.appendChild(itemBtn);
        });

        section.appendChild(listEl);
      }

      nav.appendChild(section);
    });
  }

  function renderSidebarNav() {
    var nav = $('concept-nav');
    if (!nav) return;

    var filtered = getFilteredConcepts();
    nav.innerHTML = '';

    if (!filtered.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-search';
      empty.textContent = 'No concepts match your filter.';
      nav.appendChild(empty);
      return;
    }

    if (state.level === 'All') {
      var coreItems = filtered.filter(function (c) { return getConceptLevel(c) === 'Core'; });
      var advItems = filtered.filter(function (c) { return getConceptLevel(c) === 'Advanced'; });
      var proItems = filtered.filter(function (c) { return getConceptLevel(c) === 'Pro'; });
      var dsaItems = filtered.filter(function (c) { return getConceptLevel(c) === 'DSA'; });
      var projItems = filtered.filter(function (c) { return getConceptLevel(c) === 'Project'; });

      if (coreItems.length) {
        var coreHead = document.createElement('div');
        coreHead.className = 'track-section-head';
        coreHead.innerHTML = '<span class="track-section-head__title">Core Track</span><span class="mod__count">' + coreItems.length + '</span>';
        nav.appendChild(coreHead);
        renderCategoryGroups(nav, coreItems, 0);
      }

      if (advItems.length) {
        var advHead = document.createElement('div');
        advHead.className = 'track-section-head track-section-head--adv';
        advHead.innerHTML = '<span class="track-section-head__title">Advanced &middot; Principal</span><span class="track-badge track-badge--adv">ADV</span>';
        nav.appendChild(advHead);
        renderCategoryGroups(nav, advItems, 1);
      }

      if (proItems.length) {
        var proHead = document.createElement('div');
        proHead.className = 'track-section-head track-section-head--pro';
        proHead.innerHTML = '<span class="track-section-head__title">Pro Programmers</span><span class="track-badge track-badge--pro">PRO</span>';
        nav.appendChild(proHead);
        renderCategoryGroups(nav, proItems, 2);
      }

      if (dsaItems.length) {
        var dsaHead = document.createElement('div');
        dsaHead.className = 'track-section-head track-section-head--dsa';
        dsaHead.innerHTML = '<span class="track-section-head__title">DSA &middot; Algorithms</span><span class="track-badge track-badge--dsa">DSA</span>';
        nav.appendChild(dsaHead);
        renderCategoryGroups(nav, dsaItems, 3);
      }

      if (projItems.length) {
        var projHead = document.createElement('div');
        projHead.className = 'track-section-head track-section-head--proj';
        projHead.innerHTML = '<span class="track-section-head__title">Projects &middot; Multi-File</span><span class="track-badge track-badge--proj">PROJ</span>';
        nav.appendChild(projHead);
        renderCategoryGroups(nav, projItems, 4);
      }
      return;
    }

    var offsetMap = { Core: 0, Advanced: 1, Pro: 2, DSA: 3, Project: 4 };
    renderCategoryGroups(nav, filtered, offsetMap[state.level] || 0);
  }

  function renderProgress() {
    var scoped = getConceptsForLevel(state.level);
    var total = scoped.length;
    var count = 0;
    scoped.forEach(function (c) {
      if (state.exploredIds.has(c.id)) count++;
    });

    var pct = total ? Math.round((count / total) * 100) : 0;
    var countEl = $('progress-count');
    var fillEl = $('progress-bar-fill');
    var trackEl = $('progress-bar-track');

    if (countEl) {
      if (state.level === 'All') {
        countEl.textContent = count + ' / ' + total;
      } else {
        countEl.textContent = count + ' / ' + total + ' (' + state.level + ')';
      }
    }
    if (fillEl) fillEl.style.width = pct + '%';
    if (trackEl) trackEl.setAttribute('aria-valuenow', String(pct));
  }

  // =========================================================================
  // Render Center Stage & Timeline
  // =========================================================================

  function renderStage() {
    var concept = getCurrentConcept();
    if (!concept) return;

    var steps = (concept.visual && Array.isArray(concept.visual.steps)) ? concept.visual.steps : [];
    if (!steps.length) return;

    if (state.stepIndex < 0) state.stepIndex = 0;
    if (state.stepIndex >= steps.length) state.stepIndex = steps.length - 1;

    var step = steps[state.stepIndex];

    $('step-counter-badge').textContent = 'Step ' + (state.stepIndex + 1) + ' / ' + steps.length;
    $('prev-step-btn').disabled = state.stepIndex === 0;
    $('next-step-btn').disabled = state.stepIndex === steps.length - 1;

    // Step pills
    var pillsEl = $('step-pills');
    pillsEl.innerHTML = '';
    steps.forEach(function (s, idx) {
      var pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'step-pill' + (idx === state.stepIndex ? ' is-active' : '');
      pill.setAttribute('role', 'tab');
      pill.setAttribute('aria-selected', String(idx === state.stepIndex));
      pill.innerHTML = '<span class="step-pill__idx">' + (idx + 1) + '.</span><span>' + escapeHtml(s.label || ('Step ' + (idx + 1))) + '</span>';
      pill.addEventListener('click', function () {
        stopPlayback();
        state.stepIndex = idx;
        renderStage();
      });
      pillsEl.appendChild(pill);
    });

    // Diagram SVG
    var canvas = $('diagram-canvas');
    canvas.innerHTML = step.svg || '';
    canvas.setAttribute('aria-label', (concept.title || '') + ' — ' + (step.label || '') + ': ' + (step.caption || ''));
    // Trigger subtle fade animation
    canvas.style.animation = 'none';
    void canvas.offsetWidth;
    canvas.style.animation = '';

    // Caption
    $('step-label-inline').textContent = step.label || ('Step ' + (state.stepIndex + 1));
    $('step-caption').innerHTML = formatRichText(step.caption || '');

    // Timeline stepper
    var pct = steps.length > 1 ? (state.stepIndex / (steps.length - 1)) * 100 : 100;
    $('timeline-fill').style.width = pct + '%';

    var timelineSteps = $('timeline-steps');
    timelineSteps.innerHTML = '';
    steps.forEach(function (s, idx) {
      var item = document.createElement('button');
      item.type = 'button';
      var cls = 'timeline__item';
      if (idx < state.stepIndex) cls += ' is-done';
      if (idx === state.stepIndex) cls += ' is-current';
      item.className = cls;
      item.innerHTML =
        '<span class="timeline__dot">' + (idx < state.stepIndex ? '✓' : (idx + 1)) + '</span>' +
        '<span class="timeline__label">' + escapeHtml(s.label || ('Step ' + (idx + 1))) + '</span>';
      item.addEventListener('click', function () {
        stopPlayback();
        state.stepIndex = idx;
        renderStage();
      });
      timelineSteps.appendChild(item);
    });

    updatePlayButton();
  }

  // =========================================================================
  // Render Code, IDE Package Explorer & Line Walkthrough
  // =========================================================================

  function getActiveCodeContext(concept) {
    var codeObj = (concept && concept.code) ? concept.code : {};
    var files = (concept && Array.isArray(concept.projectFiles) && concept.projectFiles.length)
      ? concept.projectFiles
      : null;

    if (!files) {
      return {
        isProject: false,
        files: [],
        activeFile: null,
        filename: codeObj.filename || 'main.go',
        source: codeObj.source || '',
        walkthrough: Array.isArray(codeObj.walkthrough) ? codeObj.walkthrough : [],
        packageName: '',
        role: ''
      };
    }

    var chosen = null;
    if (state.activeFilePath) {
      chosen = files.find(function (f) { return f.path === state.activeFilePath; });
    }
    if (!chosen && codeObj.filename) {
      chosen = files.find(function (f) { return f.path === codeObj.filename; });
    }
    if (!chosen) {
      chosen = files.find(function (f) { return String(f.path || '').endsWith('.go'); }) || files[0];
    }
    state.activeFilePath = chosen.path;

    return {
      isProject: true,
      files: files,
      activeFile: chosen,
      filename: chosen.path || 'main.go',
      source: chosen.source || '',
      walkthrough: Array.isArray(chosen.walkthrough) ? chosen.walkthrough : [],
      packageName: chosen.packageName || '',
      role: chosen.role || ''
    };
  }

  function buildExplorerTree(files) {
    var root = { dirs: new Map(), files: [] };
    files.forEach(function (file) {
      var parts = String(file.path || '').split('/').filter(Boolean);
      var node = root;
      for (var i = 0; i < parts.length - 1; i++) {
        var dirName = parts[i];
        if (!node.dirs.has(dirName)) {
          node.dirs.set(dirName, {
            name: dirName,
            path: parts.slice(0, i + 1).join('/'),
            dirs: new Map(),
            files: []
          });
        }
        node = node.dirs.get(dirName);
      }
      node.files.push({
        name: parts.length ? parts[parts.length - 1] : file.path,
        file: file
      });
    });
    return root;
  }

  function renderExplorerNode(container, node, activePath) {
    var dirEntries = Array.from(node.dirs.values()).sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
    var fileEntries = node.files.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });

    dirEntries.forEach(function (dir) {
      var group = document.createElement('div');
      group.className = 'ide-folder-group';

      var isCollapsed = state.collapsedExplorerFolders.has(dir.path);

      var folderBtn = document.createElement('button');
      folderBtn.type = 'button';
      folderBtn.className = 'ide-folder-btn';
      folderBtn.setAttribute('aria-expanded', String(!isCollapsed));
      folderBtn.innerHTML =
        '<span class="ide-folder-chevron" aria-hidden="true">' + (isCollapsed ? '▸' : '▾') + '</span>' +
        '<span>' + escapeHtml(dir.name) + '/</span>';

      folderBtn.addEventListener('click', function () {
        if (state.collapsedExplorerFolders.has(dir.path)) {
          state.collapsedExplorerFolders.delete(dir.path);
        } else {
          state.collapsedExplorerFolders.add(dir.path);
        }
        renderCodeAndWalkthrough();
      });

      group.appendChild(folderBtn);

      if (!isCollapsed) {
        var children = document.createElement('div');
        children.className = 'ide-folder-children';
        renderExplorerNode(children, dir, activePath);
        group.appendChild(children);
      }

      container.appendChild(group);
    });

    fileEntries.forEach(function (entry) {
      var f = entry.file;
      var isActive = f.path === activePath;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ide-file-btn' + (isActive ? ' is-active' : '');
      btn.setAttribute('role', 'treeitem');
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('data-file-path', f.path);
      if (f.role) btn.title = f.role;

      var pkgLabel = f.packageName ? f.packageName : (entry.name === 'go.mod' ? 'mod' : 'file');

      btn.innerHTML =
        '<span class="ide-file-btn__left">' +
          '<span class="ide-file-icon" aria-hidden="true">' + (entry.name.endsWith('.go') ? '◇' : '▪') + '</span>' +
          '<span class="ide-file-name">' + escapeHtml(entry.name) + '</span>' +
        '</span>' +
        '<span class="ide-pkg-tag">' + escapeHtml(pkgLabel) + '</span>';

      btn.addEventListener('click', function () {
        if (state.activeFilePath === f.path) return;
        state.activeFilePath = f.path;
        state.activeWalkthroughIdx = null;
        state.highlightedLines = new Set();
        renderCodeAndWalkthrough();
      });

      container.appendChild(btn);
    });
  }

  function renderProjectExplorer(ctx) {
    var explorerEl = $('project-explorer');
    var treeEl = $('project-tree');
    var countEl = $('project-file-count');
    var roleBarEl = $('code-role-bar');
    var rolePkgEl = $('code-role-pkg');
    var roleTextEl = $('code-role-text');
    if (!explorerEl || !treeEl) return;

    if (!ctx.isProject) {
      explorerEl.hidden = true;
      treeEl.innerHTML = '';
      if (roleBarEl) roleBarEl.hidden = true;
      return;
    }

    explorerEl.hidden = false;
    if (countEl) {
      countEl.textContent = ctx.files.length + (ctx.files.length === 1 ? ' file' : ' files');
    }
    treeEl.innerHTML = '';
    var tree = buildExplorerTree(ctx.files);
    renderExplorerNode(treeEl, tree, ctx.filename);

    if (roleBarEl && rolePkgEl && roleTextEl) {
      var hasRole = Boolean(ctx.role || ctx.packageName);
      roleBarEl.hidden = !hasRole;
      if (hasRole) {
        rolePkgEl.textContent = ctx.packageName ? ('pkg ' + ctx.packageName) : 'module';
        roleTextEl.textContent = ctx.role || '';
      }
    }
  }

  function renderCodeAndWalkthrough() {
    var concept = getCurrentConcept();
    if (!concept || !concept.code) return;

    var ctx = getActiveCodeContext(concept);
    renderProjectExplorer(ctx);

    $('code-filename').textContent = ctx.filename;
    var langBadge = $('code-lang-badge');
    if (langBadge) {
      var lowerName = String(ctx.filename || '').toLowerCase();
      langBadge.textContent = lowerName.endsWith('.go') ? 'go' : (lowerName.endsWith('go.mod') ? 'mod' : 'txt');
    }

    var highlightedHtmlLines = highlightSourceByFilename(ctx.filename, ctx.source);
    var codeLinesEl = $('code-lines');
    codeLinesEl.innerHTML = '';

    highlightedHtmlLines.forEach(function (htmlLine, idx) {
      var lineNum = idx + 1;
      var row = document.createElement('div');
      row.className = 'code-line' + (state.highlightedLines.has(lineNum) ? ' is-highlighted' : '');
      row.setAttribute('data-line', String(lineNum));

      var ln = document.createElement('span');
      ln.className = 'code-ln';
      ln.textContent = String(lineNum);

      var src = document.createElement('span');
      src.className = 'code-src';
      src.innerHTML = htmlLine;

      row.appendChild(ln);
      row.appendChild(src);
      codeLinesEl.appendChild(row);
    });

    // Walkthrough list
    var walkList = $('walkthrough-list');
    walkList.innerHTML = '';
    var walkthrough = ctx.walkthrough;

    walkthrough.forEach(function (item, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'walk-item' + (state.activeWalkthroughIdx === idx ? ' is-active' : '');
      btn.innerHTML =
        '<span class="walk-item__lines">' + escapeHtml(formatLineLabel(item.lines)) + '</span>' +
        '<span class="walk-item__note">' + formatRichText(item.note || '') + '</span>';

      btn.addEventListener('click', function () {
        if (state.activeWalkthroughIdx === idx) {
          clearLineHighlight();
        } else {
          state.activeWalkthroughIdx = idx;
          state.highlightedLines = parseLineSpec(item.lines);
          applyLineHighlight(true);
        }
      });

      btn.addEventListener('mouseenter', function () {
        if (state.activeWalkthroughIdx === null) {
          state.highlightedLines = parseLineSpec(item.lines);
          applyLineHighlight(false);
        }
      });

      btn.addEventListener('mouseleave', function () {
        if (state.activeWalkthroughIdx === null) {
          state.highlightedLines = new Set();
          applyLineHighlight(false);
        }
      });

      walkList.appendChild(btn);
    });

    $('clear-highlight-btn').hidden = state.activeWalkthroughIdx === null;
    renderCodeConsole();
  }

  function getRunCommand(concept) {
    if (concept && concept.code && concept.code.runCommand) {
      return concept.code.runCommand;
    }
    var filename = (concept && concept.code && concept.code.filename) ? concept.code.filename : 'main.go';
    return 'go run ' + filename;
  }

  function renderCodeConsole() {
    var concept = getCurrentConcept();
    var runBtn = $('run-code-btn');
    var consoleEl = $('code-output-console');
    var cmdEl = $('console-cmd');
    var stdoutEl = $('console-stdout');
    if (!runBtn || !consoleEl || !cmdEl || !stdoutEl) return;

    var expected = concept && concept.code && typeof concept.code.expectedOutput === 'string'
      ? concept.code.expectedOutput
      : '';
    var hasOutput = expected.length > 0;

    runBtn.hidden = !hasOutput;
    if (!hasOutput) {
      state.consoleOpen = false;
      consoleEl.hidden = true;
      runBtn.classList.remove('is-on');
      runBtn.setAttribute('aria-expanded', 'false');
      return;
    }

    cmdEl.textContent = getRunCommand(concept);
    stdoutEl.textContent = expected;
    consoleEl.hidden = !state.consoleOpen;
    runBtn.classList.toggle('is-on', state.consoleOpen);
    runBtn.setAttribute('aria-expanded', String(state.consoleOpen));
  }

  function applyLineHighlight(scrollIntoView) {
    var rows = document.querySelectorAll('#code-lines .code-line');
    var firstMatch = null;
    rows.forEach(function (row) {
      var ln = parseInt(row.getAttribute('data-line'), 10);
      var active = state.highlightedLines.has(ln);
      row.classList.toggle('is-highlighted', active);
      if (active && !firstMatch) firstMatch = row;
    });

    var walkItems = document.querySelectorAll('#walkthrough-list .walk-item');
    walkItems.forEach(function (item, idx) {
      item.classList.toggle('is-active', idx === state.activeWalkthroughIdx);
    });

    $('clear-highlight-btn').hidden = state.activeWalkthroughIdx === null;

    if (scrollIntoView && firstMatch) {
      firstMatch.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function clearLineHighlight() {
    state.activeWalkthroughIdx = null;
    state.highlightedLines = new Set();
    applyLineHighlight(false);
  }

  function copyTextWithFeedback(text, btn, labelEl, defaultLabel) {
    if (!text) return;
    function markCopied() {
      if (btn) btn.classList.add('is-copied');
      if (labelEl) labelEl.textContent = 'Copied!';
      setTimeout(function () {
        if (btn) btn.classList.remove('is-copied');
        if (labelEl) labelEl.textContent = defaultLabel;
      }, 1500);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        markCopied();
      } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function copyCurrentCode() {
    var concept = getCurrentConcept();
    if (!concept || !concept.code) return;
    var ctx = getActiveCodeContext(concept);
    if (!ctx.source) return;
    copyTextWithFeedback(ctx.source, $('copy-code-btn'), $('copy-code-label'), 'Copy');
  }

  function copyConsoleCmd() {
    var concept = getCurrentConcept();
    var btn = $('copy-cmd-btn');
    copyTextWithFeedback(getRunCommand(concept), btn, btn, 'Copy cmd');
  }

  // =========================================================================
  // Render Full Concept View
  // =========================================================================

  function renderConcept() {
    var concept = getCurrentConcept();
    if (!concept) return;

    var navList = getTrackNavList();
    var idx = navList.findIndex(function (c) { return c.id === concept.id; });
    var level = getConceptLevel(concept);
    var levelConfig = {
      Core: { label: 'Core', cls: 'level-pill--core' },
      Advanced: { label: 'ADV · Principal', cls: 'level-pill--adv' },
      Pro: { label: 'PRO · Pro Programmers', cls: 'level-pill--pro' },
      DSA: { label: 'DSA · Algorithms', cls: 'level-pill--dsa' },
      Project: { label: 'PROJ · Multi-File Go', cls: 'level-pill--proj' }
    };
    var cfg = levelConfig[level] || levelConfig.Core;

    $('concept-number').textContent = concept.number || String(idx + 1).padStart(2, '0');
    var levelPill = $('concept-level-pill');
    if (levelPill) {
      levelPill.textContent = cfg.label;
      levelPill.className = 'level-pill ' + cfg.cls;
    }
    $('concept-category-pill').textContent = concept.category || 'Go';
    $('concept-counter').textContent = 'Concept ' + (idx + 1) + ' of ' + navList.length;
    $('concept-title').textContent = concept.title || '';
    $('concept-tagline').textContent = concept.tagline || '';

    // Explored button state
    var isExplored = state.exploredIds.has(concept.id);
    var exploredBtn = $('mark-explored-btn');
    exploredBtn.classList.toggle('is-explored', isExplored);
    exploredBtn.setAttribute('aria-pressed', String(isExplored));
    $('explored-btn-label').textContent = isExplored ? 'Explored' : 'Mark explored';

    // Explanation blocks
    var expEl = $('explanation-blocks');
    expEl.innerHTML = '';
    (concept.explanation || []).forEach(function (block) {
      var card = document.createElement('article');
      card.className = 'card guide-card';

      var h = document.createElement('h2');
      h.className = 'guide-card__title';
      h.innerHTML = formatRichText(block.heading || '');

      var p = document.createElement('p');
      p.className = 'guide-card__body';
      p.innerHTML = formatRichText(block.body || '');

      card.appendChild(h);
      card.appendChild(p);
      expEl.appendChild(card);
    });

    // Key takeaways
    var tkList = $('takeaways-list');
    tkList.innerHTML = '';
    (concept.keyTakeaways || []).forEach(function (tk) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="takeaway-check" aria-hidden="true">✓</span><span>' + formatRichText(tk) + '</span>';
      tkList.appendChild(li);
    });

    // Prev/Next Concept footer
    var prevConcept = idx > 0 ? navList[idx - 1] : null;
    var nextConcept = idx < navList.length - 1 ? navList[idx + 1] : null;

    var prevBtn = $('prev-concept-btn');
    var nextBtn = $('next-concept-btn');

    prevBtn.disabled = !prevConcept;
    $('prev-concept-title').textContent = prevConcept ? (prevConcept.number + ' · ' + prevConcept.title) : 'Start of guide';

    nextBtn.disabled = !nextConcept;
    $('next-concept-title').textContent = nextConcept ? (nextConcept.number + ' · ' + nextConcept.title) : 'End of guide';

    renderStage();
    renderCodeAndWalkthrough();
    renderSidebarNav();
    renderProgress();
  }

  function formatRichText(text) {
    var escaped = escapeHtml(text);
    var placeholders = [];
    escaped = escaped.replace(/`([^`]+)`/g, function (_, code) {
      var idx = placeholders.length;
      placeholders.push('<code>' + code + '</code>');
      return '\u0000CODE' + idx + '\u0000';
    });
    escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    escaped = escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    escaped = escaped.replace(/\u0000CODE(\d+)\u0000/g, function (_, idx) {
      return placeholders[Number(idx)];
    });
    return escaped;
  }

  function selectConcept(id) {
    if (!id || id === state.currentId) return;
    stopPlayback();
    state.currentId = id;
    state.stepIndex = 0;
    state.consoleOpen = false;
    state.activeFilePath = null;
    state.collapsedExplorerFolders = new Set();
    state.activeWalkthroughIdx = null;
    state.highlightedLines = new Set();
    saveCurrentId(id);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + id);
    }

    var sheet = $('main-content');
    if (sheet) sheet.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });

    renderConcept();
  }

  // =========================================================================
  // Resizable 3-Panel Desktop Layout
  // =========================================================================

  function clampNumber(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function getMaxPanelsBudget() {
    var body = $('app-body');
    if (!body || window.innerWidth < 1280) return null;
    return body.clientWidth - MIN_SHEET_W - RESIZERS_TOTAL_W;
  }

  function clampPanelWidths(sidebarW, railW, priority) {
    var s = clampNumber(Math.round(sidebarW), MIN_SIDEBAR_W, MAX_SIDEBAR_W);
    var r = clampNumber(Math.round(railW), MIN_RAIL_W, MAX_RAIL_W);
    var budget = getMaxPanelsBudget();

    if (budget !== null && s + r > budget) {
      if (priority === 'sidebar') {
        s = clampNumber(s, MIN_SIDEBAR_W, Math.min(MAX_SIDEBAR_W, budget - MIN_RAIL_W));
        r = clampNumber(budget - s, MIN_RAIL_W, MAX_RAIL_W);
      } else if (priority === 'rail') {
        r = clampNumber(r, MIN_RAIL_W, Math.min(MAX_RAIL_W, budget - MIN_SIDEBAR_W));
        s = clampNumber(budget - r, MIN_SIDEBAR_W, MAX_SIDEBAR_W);
      } else {
        r = clampNumber(budget - s, MIN_RAIL_W, MAX_RAIL_W);
        if (s + r > budget) {
          s = clampNumber(budget - r, MIN_SIDEBAR_W, MAX_SIDEBAR_W);
        }
      }
    }
    return { sidebar: s, rail: r };
  }

  function applyPanelWidths(sidebarW, railW, persist, priority) {
    var clamped = clampPanelWidths(sidebarW, railW, priority);
    state.sidebarWidth = clamped.sidebar;
    state.railWidth = clamped.rail;

    var root = document.documentElement;
    root.style.setProperty('--sidebar-w', clamped.sidebar + 'px');
    root.style.setProperty('--rail-w', clamped.rail + 'px');

    var leftHandle = $('resizer-left');
    var rightHandle = $('resizer-right');
    var budget = getMaxPanelsBudget();

    if (leftHandle) {
      var maxLeft = budget !== null ? Math.min(MAX_SIDEBAR_W, Math.max(MIN_SIDEBAR_W, budget - clamped.rail)) : MAX_SIDEBAR_W;
      leftHandle.setAttribute('aria-valuemax', String(Math.round(maxLeft)));
      leftHandle.setAttribute('aria-valuenow', String(clamped.sidebar));
    }
    if (rightHandle) {
      var maxRight = budget !== null ? Math.min(MAX_RAIL_W, Math.max(MIN_RAIL_W, budget - clamped.sidebar)) : MAX_RAIL_W;
      rightHandle.setAttribute('aria-valuemax', String(Math.round(maxRight)));
      rightHandle.setAttribute('aria-valuenow', String(clamped.rail));
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_SIDEBAR_W, String(clamped.sidebar));
        localStorage.setItem(STORAGE_RAIL_W, String(clamped.rail));
      } catch (e) {}
    }
  }

  function initPanelResizers() {
    var savedSidebar = DEFAULT_SIDEBAR_W;
    var savedRail = DEFAULT_RAIL_W;
    try {
      var sw = parseInt(localStorage.getItem(STORAGE_SIDEBAR_W), 10);
      var rw = parseInt(localStorage.getItem(STORAGE_RAIL_W), 10);
      if (!isNaN(sw)) savedSidebar = sw;
      if (!isNaN(rw)) savedRail = rw;
    } catch (e) {}

    applyPanelWidths(savedSidebar, savedRail, false);

    var leftHandle = $('resizer-left');
    var rightHandle = $('resizer-right');

    function attachDrag(handle, side) {
      if (!handle) return;

      handle.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || window.innerWidth < 1280) return;
        e.preventDefault();
        var startX = e.clientX;
        var startSidebar = state.sidebarWidth;
        var startRail = state.railWidth;

        handle.classList.add('is-dragging');
        document.body.classList.add('is-resizing');
        if (handle.setPointerCapture) {
          try {
            handle.setPointerCapture(e.pointerId);
          } catch (err) {}
        }

        function onMove(ev) {
          var dx = ev.clientX - startX;
          if (side === 'left') {
            applyPanelWidths(startSidebar + dx, startRail, false, 'sidebar');
          } else {
            applyPanelWidths(startSidebar, startRail - dx, false, 'rail');
          }
        }

        function onEnd(ev) {
          handle.classList.remove('is-dragging');
          document.body.classList.remove('is-resizing');
          if (handle.releasePointerCapture) {
            try {
              handle.releasePointerCapture(ev.pointerId);
            } catch (err) {}
          }
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onEnd);
          window.removeEventListener('pointercancel', onEnd);
          applyPanelWidths(state.sidebarWidth, state.railWidth, true, side === 'left' ? 'sidebar' : 'rail');
        }

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onEnd);
        window.addEventListener('pointercancel', onEnd);
      });

      handle.addEventListener('dblclick', function () {
        if (side === 'left') {
          applyPanelWidths(DEFAULT_SIDEBAR_W, state.railWidth, true, 'sidebar');
        } else {
          applyPanelWidths(state.sidebarWidth, DEFAULT_RAIL_W, true, 'rail');
        }
      });

      handle.addEventListener('keydown', function (e) {
        if (window.innerWidth < 1280) return;
        var step = e.shiftKey ? 48 : 16;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          if (side === 'left') {
            applyPanelWidths(state.sidebarWidth - step, state.railWidth, true, 'sidebar');
          } else {
            applyPanelWidths(state.sidebarWidth, state.railWidth + step, true, 'rail');
          }
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          if (side === 'left') {
            applyPanelWidths(state.sidebarWidth + step, state.railWidth, true, 'sidebar');
          } else {
            applyPanelWidths(state.sidebarWidth, state.railWidth - step, true, 'rail');
          }
        } else if (e.key === 'Enter' || e.key === 'Home') {
          e.preventDefault();
          e.stopPropagation();
          if (side === 'left') {
            applyPanelWidths(DEFAULT_SIDEBAR_W, state.railWidth, true, 'sidebar');
          } else {
            applyPanelWidths(state.sidebarWidth, DEFAULT_RAIL_W, true, 'rail');
          }
        }
      });
    }

    attachDrag(leftHandle, 'left');
    attachDrag(rightHandle, 'right');

    window.addEventListener('resize', function () {
      applyPanelWidths(state.sidebarWidth, state.railWidth, false);
    });
  }

  // =========================================================================
  // Mobile Drawer
  // =========================================================================

  function openMobileSidebar() {
    $('sidebar').classList.add('is-open');
    $('sidebar-backdrop').hidden = false;
    $('mobile-menu-btn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    $('sidebar').classList.remove('is-open');
    $('sidebar-backdrop').hidden = true;
    $('mobile-menu-btn').setAttribute('aria-expanded', 'false');
  }

  // =========================================================================
  // Event Wiring & Keyboard Shortcuts
  // =========================================================================

  function bindEvents() {
    $('theme-toggle').addEventListener('click', toggleTheme);
    $('mobile-menu-btn').addEventListener('click', function () {
      if ($('sidebar').classList.contains('is-open')) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
    });
    $('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    var searchInput = $('search-input');
    var clearSearchBtn = $('clear-search-btn');

    searchInput.addEventListener('input', function () {
      state.search = searchInput.value;
      clearSearchBtn.hidden = !state.search;
      renderSidebarNav();
    });

    clearSearchBtn.addEventListener('click', function () {
      searchInput.value = '';
      state.search = '';
      clearSearchBtn.hidden = true;
      renderSidebarNav();
      searchInput.focus();
    });

    $('mark-explored-btn').addEventListener('click', function () {
      var concept = getCurrentConcept();
      if (!concept) return;
      if (state.exploredIds.has(concept.id)) {
        state.exploredIds.delete(concept.id);
      } else {
        state.exploredIds.add(concept.id);
      }
      saveExplored();
      renderConcept();
    });

    $('prev-step-btn').addEventListener('click', function () {
      stopPlayback();
      if (state.stepIndex > 0) {
        state.stepIndex--;
        renderStage();
      }
    });

    $('next-step-btn').addEventListener('click', function () {
      stopPlayback();
      var concept = getCurrentConcept();
      var total = concept && concept.visual && concept.visual.steps ? concept.visual.steps.length : 0;
      if (state.stepIndex < total - 1) {
        state.stepIndex++;
        renderStage();
      }
    });

    $('play-pause-btn').addEventListener('click', togglePlayback);
    $('copy-code-btn').addEventListener('click', copyCurrentCode);
    $('run-code-btn').addEventListener('click', function () {
      state.consoleOpen = !state.consoleOpen;
      renderCodeConsole();
    });
    $('close-console-btn').addEventListener('click', function () {
      state.consoleOpen = false;
      renderCodeConsole();
    });
    $('copy-cmd-btn').addEventListener('click', copyConsoleCmd);
    $('clear-highlight-btn').addEventListener('click', clearLineHighlight);

    document.querySelectorAll('.track-btn[data-track]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTrack(btn.getAttribute('data-track'));
      });
    });

    $('prev-concept-btn').addEventListener('click', function () {
      var navList = getTrackNavList();
      var idx = navList.findIndex(function (c) { return c.id === state.currentId; });
      if (idx > 0) selectConcept(navList[idx - 1].id);
    });

    $('next-concept-btn').addEventListener('click', function () {
      var navList = getTrackNavList();
      var idx = navList.findIndex(function (c) { return c.id === state.currentId; });
      if (idx >= 0 && idx < navList.length - 1) selectConcept(navList[idx + 1].id);
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', function (e) {
      var targetEl = e.target;
      var tag = (targetEl && targetEl.tagName) ? targetEl.tagName.toLowerCase() : '';
      var isInput = tag === 'input' || tag === 'textarea';
      var isResizer = targetEl && targetEl.classList && targetEl.classList.contains('panel-resizer');

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
      }

      if (e.key === '/' && !isInput) {
        e.preventDefault();
        searchInput.focus();
        return;
      }

      if (e.key === 'Escape') {
        closeMobileSidebar();
        if (document.activeElement === searchInput) {
          searchInput.blur();
        }
        return;
      }

      if (isInput || isResizer) return;

      var concept = getCurrentConcept();
      var steps = (concept && concept.visual && concept.visual.steps) ? concept.visual.steps : [];

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stopPlayback();
        if (state.stepIndex > 0) {
          state.stepIndex--;
          renderStage();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stopPlayback();
        if (state.stepIndex < steps.length - 1) {
          state.stepIndex++;
          renderStage();
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlayback();
      } else if (e.key === '[') {
        var prevList = getTrackNavList();
        var prevIdx = prevList.findIndex(function (c) { return c.id === state.currentId; });
        if (prevIdx > 0) selectConcept(prevList[prevIdx - 1].id);
      } else if (e.key === ']') {
        var nextList = getTrackNavList();
        var nextIdx = nextList.findIndex(function (c) { return c.id === state.currentId; });
        if (nextIdx >= 0 && nextIdx < nextList.length - 1) selectConcept(nextList[nextIdx + 1].id);
      }
    });
  }

  // =========================================================================
  // Boot
  // =========================================================================

  function init() {
    resolveInitialConcept();
    updateThemeUI();
    initPanelResizers();
    renderTrackSwitchers();
    renderCategoryFilters();
    renderConcept();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
