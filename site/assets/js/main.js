/*
 * FRC — Interactions du site.
 * Aucune injection de HTML, aucune évaluation de code, aucune ressource externe :
 * tout le contenu dynamique passe par textContent / createElement.
 */
import { CONFIG, BRANCHES, MEMBERS, VEHICLE_CATEGORIES, VEHICLES, VEHICLE_ZONES } from './data.js?v=0abfd51586';


const doc = document.documentElement;
doc.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Crée un élément de façon sûre (texte uniquement, jamais de HTML). */
function el(tag, opts = {}, children = []) {
  const node = document.createElement(tag);
  if (opts.className) node.className = opts.className;
  if (opts.text != null) node.textContent = String(opts.text);
  if (opts.attrs) {
    for (const [k, v] of Object.entries(opts.attrs)) {
      if (v === false || v == null) continue;
      if (/^on/i.test(k) || k === 'style' || k === 'srcdoc') continue; // garde-fou
      node.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const child of children) if (child) node.append(child);
  return node;
}

const pad2 = (n) => String(n).padStart(2, '0');

/* ------------------------------------------------------------------ */
/* Révélations au défilement                                           */
/* ------------------------------------------------------------------ */
function initReveal() {
  const items = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    items.forEach((n) => n.classList.add('is-in'));
    return;
  }
  // Ce qui est déjà visible au chargement s'affiche sans attendre.
  const vh = window.innerHeight;
  items.forEach((n) => {
    if (n.getBoundingClientRect().top < vh * 0.95) n.classList.add('is-in', 'no-anim');
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.filter((n) => !n.classList.contains('is-in')).forEach((n) => io.observe(n));
}

/* ------------------------------------------------------------------ */
/* En-tête : état, progression de lecture, chapitre courant            */
/* ------------------------------------------------------------------ */
function initHeader() {
  const bar = $('.topbar');
  const label = $('[data-current-chapter]');
  const rail = $('[data-rail]');
  const chapters = $$('[data-chapter]');

  // Repères de chapitres à droite (grand écran). Doublon visuel du sommaire,
  // donc masqué aux lecteurs d'écran et hors de l'ordre de tabulation.
  if (rail) {
    for (const c of chapters) {
      rail.append(el('a', { attrs: { href: `#${c.id}`, tabindex: '-1', 'data-nav-link': true } }, [
        el('span', { text: c.dataset.chapter.split(' — ')[1] || c.dataset.chapter }),
      ]));
    }
  }
  const links = $$('[data-nav-link]');
  let ticking = false;
  let shown = null;

  const update = () => {
    ticking = false;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    bar.style.setProperty('--progress', p.toFixed(4));
    bar.classList.toggle('is-scrolled', window.scrollY > 24);

    let current = null;
    const line = window.innerHeight * 0.35;
    for (const c of chapters) if (c.getBoundingClientRect().top <= line) current = c;
    if (shown === current) return;
    shown = current;
    if (label) label.textContent = current ? current.dataset.chapter : 'Expediente';
    if (rail) rail.classList.toggle('is-on', Boolean(current));
    for (const a of links) {
      if (current && a.getAttribute('href') === `#${current.id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ------------------------------------------------------------------ */
/* Boîtes de dialogue (menu, fiches membres, visionneuse)             */
/* ------------------------------------------------------------------ */
function openDialog(dialog, opener) {
  dialog._opener = opener || document.activeElement;
  dialog.showModal();
  doc.classList.add('has-dialog');
}
function wireDialog(dialog) {
  dialog.addEventListener('close', () => {
    doc.classList.remove('has-dialog');
    const o = dialog._opener;
    if (o && typeof o.focus === 'function') o.focus({ preventScroll: true });
  });
  // Clic sur le fond = fermer.
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  $$('[data-close]', dialog).forEach((b) => b.addEventListener('click', () => dialog.close()));
}

function initMenu() {
  const dialog = $('#menu');
  const btn = $('[data-open-menu]');
  if (!dialog || !btn) return;
  wireDialog(dialog);
  btn.addEventListener('click', () => openDialog(dialog, btn));
  $$('a[href^="#"]', dialog).forEach((a) => a.addEventListener('click', () => dialog.close()));
}

/* ------------------------------------------------------------------ */
/* Diaporama d'ouverture                                               */
/* ------------------------------------------------------------------ */
function initHero() {
  const root = $('[data-hero]');
  if (!root) return;
  const slides = $$('.hero__slide', root);
  const dots = $$('[data-slide-to]', root);
  const toggle = $('[data-hero-toggle]', root);
  const status = $('[data-hero-status]', root);
  let index = 0;
  let timer = null;
  let paused = reduceMotion.matches;

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      const on = n === index;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    dots.forEach((d, n) => d.setAttribute('aria-current', n === index ? 'true' : 'false'));
    if (status) status.textContent = `Photo ${index + 1} sur ${slides.length}`;
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => { stop(); if (!paused) timer = setInterval(() => show(index + 1), 7000); };
  const syncToggle = () => {
    toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
    toggle.setAttribute('aria-label', paused ? 'Relancer le diaporama' : 'Mettre le diaporama en pause');
    root.classList.toggle('is-paused', paused);
  };

  dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.slideTo)); start(); }));
  toggle.addEventListener('click', () => { paused = !paused; syncToggle(); start(); });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  show(0); syncToggle();
  // Les photos suivantes ne se téléchargent qu'une fois la page affichée.
  const ready = () => { root.classList.add('is-ready'); start(); };
  if (document.readyState === 'complete') ready();
  else window.addEventListener('load', ready, { once: true });
}

/* ------------------------------------------------------------------ */
/* Onglets accessibles (motif ARIA tabs)                               */
/* ------------------------------------------------------------------ */
function initTabs(root) {
  const tabs = $$('[role="tab"]', root);
  const select = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  };
  const vertical = root.querySelector('[role="tablist"]')?.getAttribute('aria-orientation') === 'vertical';
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const next = vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight', 'ArrowDown'];
      const prev = vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft', 'ArrowUp'];
      let j = null;
      if (next.includes(e.key)) j = (i + 1) % tabs.length;
      else if (prev.includes(e.key)) j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j != null) { e.preventDefault(); select(tabs[j], true); }
    });
  });
  const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
  if (initial) select(initial);
}

/* ------------------------------------------------------------------ */
/* Double jeu : vue publique / vue FRC                                 */
/* ------------------------------------------------------------------ */
function initDoubleView() {
  $$('[data-double]').forEach((root) => {
    const btn = $('[data-double-toggle]', root);
    const pub = $('[data-view="public"]', root);
    const frc = $('[data-view="frc"]', root);
    const set = (on) => {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      root.classList.toggle('is-frc', on);
      pub.hidden = on;
      frc.hidden = !on;
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-pressed') !== 'true'));
    set(false);
  });
}

/* ------------------------------------------------------------------ */
/* Lexique                                                             */
/* ------------------------------------------------------------------ */
function initLexicon() {
  $$('[data-term]').forEach((b) => {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });
}

/* ------------------------------------------------------------------ */
/* Frise chronologique : remplissage au défilement                     */
/* ------------------------------------------------------------------ */
function initTimeline() {
  const tl = $('[data-timeline]');
  if (!tl) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = tl.getBoundingClientRect();
    const mid = window.innerHeight * 0.6;
    const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
    tl.style.setProperty('--tl', p.toFixed(4));
    $$('.tl__item', tl).forEach((it) => {
      it.classList.toggle('is-lit', it.getBoundingClientRect().top < mid);
    });
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ------------------------------------------------------------------ */
/* Compteurs                                                           */
/* ------------------------------------------------------------------ */
function initCounters() {
  const items = $$('[data-count]');
  const run = (n) => {
    const target = Number(n.dataset.count);
    if (reduceMotion.matches) { n.textContent = String(target); return; }
    const t0 = performance.now();
    const dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      n.textContent = String(Math.round(target * eased));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { items.forEach(run); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  items.forEach((n) => io.observe(n));
}

/* ------------------------------------------------------------------ */
/* Filtres (scènes RP)                                                 */
/* ------------------------------------------------------------------ */
function initSceneFilters() {
  const root = $('[data-scenes]');
  if (!root) return;
  const buttons = $$('[data-filter]', root);
  const cards = $$('[data-tags]', root);
  const live = $('[data-scenes-count]', root);
  const apply = (f) => {
    let n = 0;
    cards.forEach((c) => {
      const show = f === 'all' || c.dataset.tags.split(' ').includes(f);
      c.hidden = !show;
      if (show) n += 1;
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === f ? 'true' : 'false'));
    if (live) live.textContent = `${n} scène${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''}`;
  };
  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter)));
  apply('all');
}

/* ------------------------------------------------------------------ */
/* Membres                                                             */
/* ------------------------------------------------------------------ */
/** Clé de rang simple : 'Capitán' -> 'capitan', El Jefe et El Segundo -> 'direccion'. */
const plain = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const rankKey = (m) => (m.branch === 'direccion' ? 'direccion' : plain(m.rank));

/** Totaux et titulaires calculés depuis data.js : une seule source pour tout le site. */
function initRoster() {
  const total = String(MEMBERS.length);
  $$('[data-total]').forEach((n) => { n.textContent = total; });
  $$('[data-count-total]').forEach((n) => { n.dataset.count = total; n.textContent = total; });
  $$('[data-holder]').forEach((n) => {
    const [rank, branch] = n.dataset.holder.split(':');
    const list = MEMBERS.filter((m) => m.rank === rank && (!branch || m.branch === branch));
    const full = 'holderFull' in n.dataset;
    if (list.length > 6) n.textContent = `${list.length} ${rank.toLowerCase()}s`;
    else if (!list.length) n.textContent = 'À attribuer';
    else n.textContent = list.map((m) => (full && list.length === 1 && m.rp ? `${m.name} · ${m.rp}` : m.name)).join(full ? ' · ' : ', ');
  });
}

function initMembers() {
  const grid = $('[data-members]');
  if (!grid) return;
  const dialog = $('#member');
  wireDialog(dialog);
  const filters = $$('[data-member-filter]');
  const search = $('[data-member-search]');
  const none = $('[data-members-none]');
  const live = $('[data-members-live]');
  const rankLine = (m) => [m.rank, m.branch === 'direccion' ? '' : BRANCHES[m.branch]].filter(Boolean).join(' · ');
  let filter = 'all';
  let current = 0;

  const fill = (i) => {
    current = i;
    const m = MEMBERS[i];
    $('[data-m-num]', dialog).textContent = `Expediente N.º ${pad2(i + 1)}`;
    $('[data-m-name]', dialog).textContent = m.name;
    $('[data-m-rank]', dialog).textContent = rankLine(m);
    $('[data-m-rp]', dialog).textContent = m.rp || 'À venir';
    $('[data-m-gid]', dialog).textContent = m.gameId || 'À venir';
    const bio = $('[data-m-bio]', dialog);
    bio.textContent = m.bio;
    bio.hidden = !m.bio;
  };

  const cards = MEMBERS.map((m, i) => {
    const btn = el('button', {
      className: `member member--${rankKey(m)}`,
      attrs: { type: 'button', 'aria-haspopup': 'dialog' },
    }, [
      el('span', { className: 'member__rank', text: rankLine(m) }),
      el('span', { className: 'member__name', text: m.name }),
      el('span', { className: `member__rp${m.rp ? '' : ' is-none'}`, text: m.rp || 'Nom RP à venir' }),
      el('span', { className: `member__gid${m.gameId ? '' : ' is-none'}`, text: m.gameId ? `ID ${m.gameId}` : 'ID à venir' }),
    ]);
    btn.addEventListener('click', () => { fill(i); openDialog(dialog, btn); });
    const li = el('li', {}, [btn]);
    grid.append(li);
    return { li, btn, key: rankKey(m), text: plain(`${m.name} ${m.rp} ${m.gameId}`) };
  });

  const apply = () => {
    const q = plain(search ? search.value.trim() : '');
    let n = 0;
    for (const c of cards) {
      const show = (filter === 'all' || c.key === filter) && c.text.includes(q);
      c.li.hidden = !show;
      if (show) n += 1;
    }
    filters.forEach((b) => b.setAttribute('aria-pressed', b.dataset.memberFilter === filter ? 'true' : 'false'));
    none.hidden = n > 0;
    live.textContent = `${n} membre${n > 1 ? 's' : ''} affiché${n > 1 ? 's' : ''}`;
  };
  filters.forEach((b) => b.addEventListener('click', () => { filter = b.dataset.memberFilter; apply(); }));
  if (search) search.addEventListener('input', apply);

  // Précédent / suivant parmi les membres affichés.
  const step = (d) => {
    const seen = cards.map((c, i) => (c.li.hidden ? -1 : i)).filter((i) => i >= 0);
    const next = seen[(seen.indexOf(current) + d + seen.length) % seen.length];
    fill(next);
    dialog._opener = cards[next].btn;
  };
  $('[data-m-prev]', dialog).addEventListener('click', () => step(-1));
  $('[data-m-next]', dialog).addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  apply();
}

/* ------------------------------------------------------------------ */
/* Véhicules                                                           */
/* ------------------------------------------------------------------ */
function initVehicles() {
  const root = $('[data-vehicles]');
  if (!root) return;
  const list = el('div', { className: 'vtabs__list', attrs: { role: 'tablist', 'aria-label': 'Catégories de véhicules' } });
  const panels = el('div', { className: 'vtabs__panels' });

  VEHICLE_CATEGORIES.forEach((cat, i) => {
    const items = VEHICLES.filter((v) => v.category === cat.id);
    const tabId = `vtab-${cat.id}`;
    const panelId = `vpanel-${cat.id}`;
    list.append(el('button', {
      className: 'vtabs__tab',
      attrs: { role: 'tab', id: tabId, 'aria-controls': panelId, 'aria-selected': i === 0 ? 'true' : 'false', type: 'button' },
    }, [
      el('span', { className: 'vtabs__label', text: cat.label }),
      el('span', { className: 'vtabs__count', text: pad2(items.length) }),
    ]));
    const ul = el('ul', { className: 'vgrid' });
    items.forEach((v) => {
      const zone = VEHICLE_ZONES[v.zone] || '';
      ul.append(el('li', { className: `vcard vcard--${v.zone}` }, [
        el('img', { className: 'vcard__img', attrs: { src: `assets/img/vehiculos/${v.img}.webp`, alt: v.model, loading: 'lazy', decoding: 'async' } }),
        el('span', { className: 'vcard__model', text: v.model }),
        el('span', { className: 'vcard__zone', text: zone }),
        v.usage ? el('span', { className: 'vcard__usage', text: v.usage }) : null,
      ]));
    });
    panels.append(el('div', {
      className: 'vtabs__panel',
      attrs: { role: 'tabpanel', id: panelId, 'aria-labelledby': tabId, tabindex: '0' },
    }, [ul]));
  });
  root.append(list, panels);
  initTabs(root);
}

/* ------------------------------------------------------------------ */
/* Archives : visionneuse                                              */
/* ------------------------------------------------------------------ */
function initGallery() {
  const items = $$('[data-full]');
  const dialog = $('#lightbox');
  if (!items.length || !dialog) return;
  wireDialog(dialog);
  const img = $('[data-lb-img]', dialog);
  const cap = $('[data-lb-cap]', dialog);
  const num = $('[data-lb-num]', dialog);
  let index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const it = items[index];
    const thumb = $('img', it);
    img.src = it.dataset.full;
    img.width = Number(it.dataset.w);
    img.height = Number(it.dataset.h);
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = it.dataset.caption || '';
    num.textContent = `${pad2(index + 1)} / ${pad2(items.length)}`;
  };
  items.forEach((it, i) => it.addEventListener('click', () => { show(i); openDialog(dialog, it); }));
  $('[data-lb-prev]', dialog).addEventListener('click', () => show(index - 1));
  $('[data-lb-next]', dialog).addEventListener('click', () => show(index + 1));
  let x0 = null;
  dialog.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  dialog.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 48) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });
}

/* ------------------------------------------------------------------ */
/* Compte à rebours jusqu'à la réponse                                 */
/* ------------------------------------------------------------------ */
function initCountdown() {
  const out = $('[data-countdown]');
  if (!out) return;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(CONFIG.responseDate);
  if (!m) return;
  const target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.round((target - today) / 86400000);
  const label = $('[data-countdown-label]');
  if (days > 1) { out.textContent = String(days); label.textContent = 'jours avant la réponse du staff'; }
  else if (days === 1) { out.textContent = '1'; label.textContent = 'jour avant la réponse du staff'; }
  else if (days === 0) { out.textContent = 'J'; label.textContent = 'Jour de la réponse du staff'; }
  else { out.textContent = '✓'; label.textContent = 'Les réponses du staff sont tombées'; }
}

/* ------------------------------------------------------------------ */
/* Parallaxe légère                                                    */
/* ------------------------------------------------------------------ */
function initParallax() {
  if (reduceMotion.matches) return;
  const items = $$('[data-parallax]');
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    items.forEach((n) => {
      const r = n.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const k = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
      n.style.setProperty('--py', `${(k * -8).toFixed(3)}%`);
    });
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ------------------------------------------------------------------ */
/* Protection du contenu (dissuasion : copie, clic droit, raccourcis)  */
/* ------------------------------------------------------------------ */
function initProtection() {
  const notice = '© Fuerza Revolucionaria Cubana — contenu protégé.';
  const typing = (e) => e.target instanceof HTMLInputElement;
  const block = (e) => {
    if (typing(e)) return;
    e.preventDefault();
    if (e.clipboardData) e.clipboardData.setData('text/plain', notice);
  };
  document.addEventListener('copy', block);
  document.addEventListener('cut', block);
  document.addEventListener('contextmenu', (e) => { if (!typing(e)) e.preventDefault(); });
  document.addEventListener('dragstart', (e) => e.preventDefault());
  document.addEventListener('selectstart', (e) => { if (!typing(e)) e.preventDefault(); });
  document.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (typing(e) && ['a', 'c', 'x'].includes(k) && !e.shiftKey) return;
    if ((mod && ['a', 'c', 'x', 's', 'u', 'p'].includes(k))
      || (mod && e.shiftKey && ['i', 'j', 'c'].includes(k))
      || e.key === 'F12') {
      e.preventDefault();
    }
  });
}

/* ------------------------------------------------------------------ */
function boot() {
  initProtection();
  initRoster();
  initReveal();
  initHeader();
  initMenu();
  initHero();
  $$('[data-tabs]').forEach(initTabs);
  initDoubleView();
  initLexicon();
  initTimeline();
  initCounters();
  initSceneFilters();
  initMembers();
  initVehicles();
  initGallery();
  initCountdown();
  initParallax();
  const year = $('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
}

boot();
