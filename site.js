// Shared by every page: draws the menu and remembers which pages the visitor has unlocked.
// A story (or any script) can call Site.unlock("poc") to add a locked page to the menu.
(() => {
  // EDIT: the menu. Pages marked locked:true stay out of the menu until unlocked.
  // (The page still exists at its URL; this controls the menu, it is not security.)
  const PAGES = [
    { key: 'home',   href: 'index.html',  label: 'Home' },
    { key: 'dialog', href: 'dialog.html', label: 'Dialog' },
    { key: 'ttrpg',  href: 'ttrpg.html',  label: 'TTRPG' },
    { key: 'poc',    href: 'poc.html',    label: 'PoC', locked: true },
  ];
  const STORE = 'portfolio.unlocked';
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } };
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} };
  const current = document.body.dataset.page;
  let state = load();   // { key: 'new' | 'seen' }

  if (state[current] === 'new') { state[current] = 'seen'; save(); }

  function render() {
    const ul = document.getElementById('menu');
    if (!ul) return;
    ul.replaceChildren();
    PAGES.filter(p => !p.locked || state[p.key]).forEach(p => {
      const li = document.createElement('li'), a = document.createElement('a');
      a.href = p.href; a.textContent = p.label;
      if (p.key === current) a.setAttribute('aria-current', 'page');
      li.append(a);
      if (state[p.key] === 'new' && p.key !== current) {
        const n = document.createElement('span');
        n.className = 'new'; n.textContent = 'new';
        li.append(n);
      }
      ul.append(li);
    });
  }

  window.Site = {
    // Only pages listed above as locked can be unlocked, so story text can't do anything else.
    unlock(key) {
      const p = PAGES.find(p => p.key === key && p.locked);
      if (!p || state[key]) return false;
      state[key] = 'new'; save(); render();
      return true;
    }
  };
  window.addEventListener('storage', () => { state = load(); render(); });
  render();
})();
