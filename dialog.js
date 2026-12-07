// Plays an Ink story (compiled in the browser by inkjs) with click-through lines,
// choice buttons and optional timed default choices.
(() => {
  const $ = s => document.querySelector(s);
  const storyUrl = $('[data-story]').dataset.story;   // set in dialog.html
  const log = $('#log'), ctl = $('#ctl'), auto = $('#auto');
  let story, timer;

  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const fmt = s => esc(s).replace(/\[(\/?)i\]/g, '<$1em>').replace(/\[(\/?)b\]/g, '<$1strong>');

  function add(html, cls) {
    log.querySelectorAll('.now').forEach(x => x.classList.remove('now'));
    const p = document.createElement('p');
    p.className = 'ln now ' + (cls || '');
    p.innerHTML = html;
    log.append(p);
    log.scrollTop = log.scrollHeight;
  }
  function button(label, cls, fn) {
    const b = document.createElement('button');
    b.className = cls; b.textContent = label; b.onclick = fn;
    return b;
  }
  const nextLine = () => {
    while (story.canContinue) { const t = story.Continue().trim(); if (t) return t; }
    return null;
  };

  function step() {
    clearInterval(timer);
    ctl.replaceChildren();
    const t = nextLine();
    if (t !== null) add(fmt(t));
    if (story.canContinue) {
      const b = button('Continue', 'btn', step);
      ctl.append(b); b.focus({ preventScroll: true });
    } else if (story.currentChoices.length) {
      let def;
      story.currentChoices.forEach((c, i) => {
        const b = document.createElement('button');
        b.className = 'opt';
        b.innerHTML = '<span class="n">' + (i + 1) + '</span><span>' + fmt(c.text) + '</span>';
        b.onclick = () => pick(c);
        ctl.append(b);
        for (const tag of c.tags || []) {
          const m = tag.match(/^default(?:\s*:\s*(\d+(?:\.\d+)?))?$/);
          if (m) def = { c, b, secs: m[1] ? +m[1] : 5 };
        }
      });
      if (def && auto.checked) countdown(def);
    } else {
      add('The end.', 'end');
      const b = button('Play again', 'btn', start);
      ctl.append(b); b.focus({ preventScroll: true });
    }
  }
  function pick(c) {
    clearInterval(timer);
    add('› ' + fmt(c.text), 'pick');
    story.ChooseChoiceIndex(c.index);
    step();
  }
  function countdown({ c, b, secs }) {
    const bar = document.createElement('i'), cd = document.createElement('span');
    bar.className = 'bar'; cd.className = 'cd'; cd.setAttribute('aria-hidden', 'true');
    b.append(cd, bar);
    const total = secs * 1000, end = Date.now() + total;
    timer = setInterval(() => {
      const left = end - Date.now();
      if (left <= 0) return pick(c);
      bar.style.width = (left / total * 100) + '%';
      cd.textContent = Math.ceil(left / 1000) + 's';
    }, 100);
  }

  async function start() {
    clearInterval(timer);
    log.replaceChildren(); ctl.replaceChildren();
    let source;
    try {
      // Re-read the file every time, so edits show up when you press Restart.
      const res = await fetch(storyUrl, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      source = await res.text();
    } catch (e) {
      add('Could not load ' + esc(storyUrl) + ' (' + esc(e.message) + '). Open this page through a web server or your GitHub Pages address, not as a file from your disk.', 'pick');
      return;
    }
    if (/^\s*</.test(source)) {
      // Ink never starts with "<". This is usually HTML or an image saved under the wrong name.
      add(esc(storyUrl) + ' does not look like an Ink story: it starts with "&lt;", like HTML or SVG. Check that the file in your repo contains your story.', 'pick');
      return;
    }
    $('#src').textContent = source.trim();
    const errors = [];
    try {
      story = new inkjs.Compiler(source, { errorHandler: m => errors.push(m) }).Compile();
    } catch (e) { errors.push(e.message); }
    if (errors.length || !story) {
      add('The story could not be compiled:', 'pick');
      errors.forEach(m => add(esc(m), ''));
      return;
    }
    story.onError = m => add(esc(String(m)), '');
    // Ink calls these through "EXTERNAL name(args)" in story.ink. Only bind what you want stories to do.
    story.BindExternalFunction('unlock', page => window.Site.unlock(page), false);
    step();
  }

  auto.onchange = () => {
    if (!auto.checked) { clearInterval(timer); ctl.querySelectorAll('.bar,.cd').forEach(x => x.remove()); }
  };
  $('#restart').onclick = start;
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const opts = ctl.querySelectorAll('.opt'), n = parseInt(e.key, 10);
    if (n >= 1 && n <= opts.length) opts[n - 1].click();
  });
  start();
})();