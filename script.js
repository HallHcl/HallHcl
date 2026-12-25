/* Resume page behavior: theme, print, scroll progress, reveal, active nav, skill filter, terminal.
   The page works without this file; it only adds these extras. */
(function () {
  'use strict';

  // Text for the terminal. Keep it in sync with index.html.
  var DATA = {
    name: 'Chanachol Kamolprapa',
    headline: 'System engineer · network monitoring · automation · AI tools',
    email: 'k.chanachol017@gmail.com',
    github: 'https://github.com/HallHcl',
    stack: [
      '[systems]     AlmaLinux   Ubuntu      Docker       Nginx',
      '[monitoring]  Zabbix      SNMP        Grafana      VictoriaLogs',
      '[automation]  Ansible     Python      Bash         n8n',
      '[apps]        TypeScript  React       FastAPI      PostgreSQL',
      '[ai-ops]      MCP         Gemini      GLPI'
    ],
    projects: [
      'Incident automation pipeline (Lab)',
      'Data center inventory (DCIM) v2 (Prototype)',
      'Zabbix report portal (Prototype)',
      'Infrastructure knowledge platform (Prototype)',
      'Zabbix SNMP / ICMP bulk tool (Prototype)',
      'Offline install kit (Prototype)',
      'Build and test service (Prototype)',
      'H3C Cloudnet → Zabbix (Team of two)'
    ],
    work: 'Junior System Engineer · May 2026 – now',
    education: 'B.Sc. in Digital and Information Technology — PIM · First-Class Honours · 2022–2026',
    sections: ['about', 'skills', 'projects', 'other', 'work', 'education']
  };

  function text(lines) {
    return lines.map(function (t) { return { text: t }; });
  }

  // Pure function: command text in, lines (and an optional page action) out.
  function runCommand(raw) {
    var input = String(raw == null ? '' : raw).trim().slice(0, 60);
    if (!input) {
      return { lines: [], action: null };
    }
    var parts = input.toLowerCase().split(/\s+/);
    var cmd = parts[0];
    var arg = parts[1] || '';
    switch (cmd) {
      case 'help':
        return { lines: text([
          'Commands: help, whoami, skills, projects, work, education, contact, goto <section>, theme, clear',
          'Sections: ' + DATA.sections.join(', ')
        ]), action: null };
      case 'whoami':
        return { lines: text([DATA.name, DATA.headline]), action: null };
      case 'skills':
        return { lines: DATA.stack.map(function (t) { return { text: t, mono: true }; }), action: null };
      case 'projects':
        return {
          lines: text(DATA.projects.map(function (p, i) { return (i + 1) + '. ' + p; })
            .concat(['Type goto projects to read more.'])),
          action: null
        };
      case 'work':
        return { lines: text([DATA.work]), action: null };
      case 'education':
        return { lines: text([DATA.education]), action: null };
      case 'contact':
        return {
          lines: [
            { text: 'Email: ', link: { text: DATA.email, href: 'mailto:' + DATA.email } },
            { text: 'GitHub: ', link: { text: 'github.com/HallHcl', href: DATA.github } }
          ],
          action: null
        };
      case 'goto':
        if (DATA.sections.indexOf(arg) === -1) {
          return { lines: text(['Section not found: ' + (arg || '(empty)') + '. Sections: ' + DATA.sections.join(', ')]), action: null };
        }
        return { lines: text(['Going to ' + arg + '.']), action: { type: 'goto', id: arg } };
      case 'theme':
        return { lines: [], action: { type: 'theme' } };
      case 'clear':
        return { lines: [], action: { type: 'clear' } };
      default:
        return { lines: text(['Command not found: ' + cmd + '. Type help.']), action: null };
    }
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { runCommand: runCommand, DATA: DATA };
    return;
  }

  window.resumeScriptReady = true;
  var root = document.documentElement;
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  // Theme
  var themeButton = document.getElementById('theme-toggle');
  function isLight() { return root.getAttribute('data-theme') === 'light'; }
  function setThemeLabel() {
    if (themeButton) { themeButton.textContent = isLight() ? 'Dark mode' : 'Light mode'; }
  }
  function toggleTheme() {
    var toLight = !isLight();
    if (toLight) { root.setAttribute('data-theme', 'light'); } else { root.removeAttribute('data-theme'); }
    try { localStorage.setItem('theme', toLight ? 'light' : 'dark'); } catch (e) {}
    setThemeLabel();
    return toLight;
  }
  if (themeButton) {
    themeButton.hidden = false;
    setThemeLabel();
    themeButton.addEventListener('click', toggleTheme);
  }

  // Save as PDF
  var printButton = document.getElementById('print-button');
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener('click', function () { window.print(); });
  }

  // Scroll progress bar
  var bar = document.getElementById('progress-bar');
  var ticking = false;
  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = 'scaleX(' + ratio + ')';
    ticking = false;
  }
  if (bar) {
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
    }, { passive: true });
    updateProgress();
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  each(document.querySelectorAll('.cards'), function (list) {
    each(list.children, function (child, i) { child.style.setProperty('--d', String(i)); });
  });
  function revealAll() { each(revealEls, function (el) { el.classList.add('is-visible'); }); }
  if (reduced || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    each(revealEls, function (el) { revealer.observe(el); });
  }

  // Active nav link
  var navLinks = {};
  each(document.querySelectorAll('.nav a'), function (a) { navLinks[a.getAttribute('href').slice(1)] = a; });
  var sectionToNav = { top: null, about: 'about', skills: 'skills', projects: 'projects', other: 'projects', work: 'work' };
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var key = sectionToNav[entry.target.id];
        Object.keys(navLinks).forEach(function (k) {
          if (k === key) { navLinks[k].setAttribute('aria-current', 'true'); } else { navLinks[k].removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(sectionToNav).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { spy.observe(el); }
    });
  }

  // Skill filter
  var skillButtons = document.querySelectorAll('.skill');
  var items = document.querySelectorAll('[data-skills]');
  var status = document.getElementById('filter-status');
  var active = null;

  function skillName(skill) {
    var b = document.querySelector('.skill[data-skill="' + skill + '"]');
    return b ? b.textContent.trim() : skill;
  }

  function renderStatus(skill, shown) {
    status.textContent = '';
    if (!skill) { return; }
    var name = skillName(skill);
    var message = shown === 0
      ? 'No project on this page uses ' + name + '.'
      : 'Showing ' + shown + ' of ' + items.length + ' projects that use ' + name + '.';
    var span = document.createElement('span');
    span.textContent = message;
    status.appendChild(span);
    if (shown > 0) {
      var link = document.createElement('a');
      link.href = '#projects';
      link.textContent = 'See projects';
      status.appendChild(link);
    }
    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'button button-sm';
    clear.textContent = 'Show all';
    clear.addEventListener('click', function () {
      var previous = document.querySelector('.skill[data-skill="' + active + '"]');
      applyFilter(null);
      if (previous) { previous.focus(); }
    });
    status.appendChild(clear);
  }

  function applyFilter(skill) {
    active = skill;
    var shown = 0;
    each(items, function (item) {
      var match = !skill || item.getAttribute('data-skills').split(' ').indexOf(skill) !== -1;
      item.hidden = !match;
      if (match) {
        shown += 1;
        item.classList.add('is-visible');
      }
    });
    each(skillButtons, function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-skill') === skill));
    });
    each(document.querySelectorAll('[data-empty]'), function (p) {
      var group = document.getElementById(p.getAttribute('data-empty'));
      var any = group && group.querySelector('[data-skills]:not([hidden])');
      p.hidden = !skill || !!any;
      p.textContent = skill ? 'No project in this group uses ' + skillName(skill) + '.' : '';
    });
    if (status) { renderStatus(skill, shown); }
  }

  each(skillButtons, function (b) {
    b.addEventListener('click', function () {
      var skill = b.getAttribute('data-skill');
      applyFilter(active === skill ? null : skill);
    });
  });

  window.addEventListener('beforeprint', function () {
    applyFilter(null);
    revealAll();
  });

  // Terminal
  var log = document.getElementById('term-log');
  var form = document.getElementById('term-form');
  var input = document.getElementById('term-input');
  var hint = document.getElementById('term-hint');
  var suggest = document.getElementById('term-suggest');
  var body = document.getElementById('term-body');
  if (!log || !form || !input) { return; }

  var commandHistory = [];
  var historyIndex = 0;

  function addLine(parts, className) {
    var p = document.createElement('p');
    if (className) { p.className = className; }
    parts.forEach(function (part) {
      var node;
      if (part.href) {
        node = document.createElement('a');
        node.href = part.href;
      } else {
        node = document.createElement('span');
        if (part.cls) { node.className = part.cls; }
      }
      node.textContent = part.text;
      p.appendChild(node);
    });
    log.appendChild(p);
    while (log.children.length > 80) { log.removeChild(log.firstElementChild); }
    log.scrollTop = log.scrollHeight;
    return p;
  }

  function echo(command) {
    return addLine([{ text: 'hall@infra:~$ ', cls: 'term-prompt' }, { text: command }]);
  }

  function printResult(result) {
    result.lines.forEach(function (line) {
      var parts = [{ text: line.text }];
      if (line.link) { parts.push({ text: line.link.text, href: line.link.href }); }
      addLine(parts, line.mono ? 'term-mono' : '');
    });
  }

  function execute(raw) {
    var command = String(raw).trim();
    if (!command) { return; }
    if (finishIntro) { finishIntro(); }
    echo(command);
    commandHistory.push(command);
    if (commandHistory.length > 20) { commandHistory.shift(); }
    historyIndex = commandHistory.length;
    var result = runCommand(command);
    printResult(result);
    if (!result.action) { return; }
    if (result.action.type === 'clear') {
      intro();
    } else if (result.action.type === 'theme') {
      addLine([{ text: 'Theme: ' + (toggleTheme() ? 'light' : 'dark') }]);
    } else if (result.action.type === 'goto') {
      var target = document.getElementById(result.action.id);
      if (target) { target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value;
    input.value = '';
    execute(value);
  });

  input.addEventListener('keydown', function (event) {
    if (!commandHistory.length) { return; }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = commandHistory[historyIndex];
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      historyIndex = Math.min(commandHistory.length, historyIndex + 1);
      input.value = commandHistory[historyIndex] || '';
    }
  });

  each(suggest.querySelectorAll('[data-cmd]'), function (b) {
    b.addEventListener('click', function () { execute(b.getAttribute('data-cmd')); });
  });

  body.addEventListener('click', function (event) {
    var selected = window.getSelection && String(window.getSelection());
    if (!form.hidden && event.target.tagName !== 'A' && !selected) { input.focus(); }
  });

  function showInput() {
    form.hidden = false;
    hint.hidden = false;
    suggest.hidden = false;
    log.setAttribute('aria-busy', 'false');
  }

  // Intro: type "whoami", then print the answer. Runs on load and after "clear".
  var typingTimer = null;
  var pauseTimer = null;
  var finishIntro = null;

  function cancelIntro() {
    window.clearInterval(typingTimer);
    window.clearTimeout(pauseTimer);
    finishIntro = null;
  }

  function intro() {
    cancelIntro();
    log.setAttribute('aria-busy', 'true');
    log.textContent = '';
    var word = 'whoami';
    var line = addLine([{ text: 'hall@infra:~$ ', cls: 'term-prompt' }, { text: reduced ? word : '' }]);
    var typed = line.lastChild;
    var cursor = null;
    finishIntro = function () {
      cancelIntro();
      typed.textContent = word;
      if (cursor && cursor.parentNode) { cursor.parentNode.removeChild(cursor); }
      printResult(runCommand('whoami'));
      showInput();
    };
    if (reduced) {
      finishIntro();
      return;
    }
    cursor = document.createElement('span');
    cursor.className = 'term-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    line.appendChild(cursor);
    var i = 0;
    typingTimer = window.setInterval(function () {
      i += 1;
      typed.textContent = word.slice(0, i);
      if (i >= word.length) {
        window.clearInterval(typingTimer);
        pauseTimer = window.setTimeout(function () {
          if (finishIntro) { finishIntro(); }
        }, 300);
      }
    }, 90);
  }

  intro();
})();
