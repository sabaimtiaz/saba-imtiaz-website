// Round 2 and 3 helpers: colour switcher, outlet list, featured-piece box, option toggles, and the Writing page.
// Load in <head> (not deferred) so a saved palette applies before the page paints.
(() => {
  const PALETTES = [["rose", "Rose"], ["sage", "Sage"], ["delft", "Delft blue"], ["night", "Night"]];
  const root = document.documentElement;
  const get = (store, k) => { try { return store.getItem(k); } catch { return null; } };
  const put = (store, k, v) => { try { store.setItem(k, v); } catch {} };
  // A homepage can name its own storage key and starting palette (round 3 starts on Delft blue).
  // The Writing page picks up whichever homepage the visitor came from in this tab.
  if (root.dataset.paletteKey) { put(sessionStorage, "saba-palette-key", root.dataset.paletteKey); put(sessionStorage, "saba-palette-default", root.dataset.defaultPalette || ""); }
  const KEY = root.dataset.paletteKey || get(sessionStorage, "saba-palette-key") || "saba-palette";
  const DEFAULT = root.dataset.defaultPalette || get(sessionStorage, "saba-palette-default") || "";
  const save = v => put(localStorage, KEY, v);
  const saved = get(localStorage, KEY);
  const prefersDark = (() => { try { return matchMedia("(prefers-color-scheme: dark)").matches; } catch { return false; } })();
  if (PALETTES.some(([k]) => k === saved)) root.dataset.palette = saved;
  else if (DEFAULT && !prefersDark) root.dataset.palette = DEFAULT;

  const slug = s => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const countBy = (rows, f) => { const m = new Map(); rows.forEach(r => [].concat(f(r)).forEach(k => k && m.set(k, (m.get(k) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };

  function palettes() {
    document.querySelectorAll("[data-palettes]").forEach(el => {
      const current = root.dataset.palette;
      el.innerHTML = `<span>Colours</span>` + PALETTES.map(([k, label]) => `<button type="button" class="swatch" data-palette="${k}" aria-label="${label}" title="${label}" aria-pressed="${current === k}"></button>`).join("");
      el.addEventListener("click", e => {
        const b = e.target.closest(".swatch"); if (!b) return;
        root.dataset.palette = b.dataset.palette; save(b.dataset.palette);
        document.querySelectorAll(".swatch").forEach(s => s.setAttribute("aria-pressed", String(s.dataset.palette === b.dataset.palette)));
      });
    });
  }

  function outlets() {
    const rows = window.ARCHIVE || [];
    const W = document.body.dataset.writingPage || "writing.html";
    const all = countBy(rows.filter(r => r.outlet !== "Other"), r => r.outlet);
    document.querySelectorAll("[data-outlets]").forEach(el => {
      if (el.dataset.source === "chosen" && window.SITE?.writtenFor) {
        el.innerHTML = window.SITE.writtenFor.map(o => `<li><a href="${W}#o-${slug(o)}">${esc(o)}</a></li>`).join("");
        const note = el.parentElement.querySelector("[data-outlets-note]");
        if (note) note.innerHTML = `…and ${all.length - window.SITE.writtenFor.length} more. <a href="${W}">All ${rows.length} pieces →</a>`;
        return;
      }
      const limit = Number(el.dataset.limit || all.length);
      const showCount = el.dataset.counts === "true";
      el.innerHTML = all.slice(0, limit).map(([o, n]) => `<li><a href="${W}#o-${slug(o)}">${esc(o)}</a>${showCount ? `<span class="count">${n}</span>` : ""}</li>`).join("");
      const note = el.parentElement.querySelector("[data-outlets-note]");
      if (note) note.innerHTML = limit < all.length ? `…and ${all.length - limit} more. <a href="${W}">All ${rows.length} pieces →</a>` : `<a href="${W}">All ${rows.length} pieces, by outlet and topic →</a>`;
    });
    document.querySelectorAll("[data-outlet-total]").forEach(el => { el.textContent = all.length; });
    document.querySelectorAll("[data-piece-total]").forEach(el => { el.textContent = rows.length; });
    const years = rows.map(r => +(r.date.match(/\d{4}/) || [9999])[0]);
    document.querySelectorAll("[data-first-year]").forEach(el => { el.textContent = Math.min(...years); });
  }

  // Option toggles for round 3: where the signup sits, and how the main box behaves.
  const OPTIONS = {
    nl: ["Newsletter signup", [["strip", "Band under menu"], ["mast", "Under the name"], ["about", "In About box"], ["box", "Newsletter box"]]],
    feature: ["Main box", [["gallery", "Gallery"], ["random", "Random pick"]]]
  };
  const OPT_KEY = "saba-r3-options";
  function options() {
    const bar = document.querySelector("[data-options]");
    if (!bar) return;
    let state = {}; try { state = JSON.parse(get(localStorage, OPT_KEY) || "{}"); } catch {}
    Object.entries(OPTIONS).forEach(([k, [, vals]]) => { if (!vals.some(([v]) => v === state[k])) state[k] = vals[0][0]; root.dataset[k] = state[k]; });
    const draw = () => {
      bar.innerHTML = Object.entries(OPTIONS).map(([k, [label, vals]]) => `<div class="opt-group" role="group" aria-label="${label}"><span class="opt-label">${label}</span>${vals.map(([v, name]) => `<button type="button" class="opt" data-k="${k}" data-v="${v}" aria-pressed="${state[k] === v}">${name}</button>`).join("")}</div>`).join("");
    };
    bar.addEventListener("click", e => {
      const b = e.target.closest(".opt"); if (!b) return;
      state[b.dataset.k] = b.dataset.v; root.dataset[b.dataset.k] = b.dataset.v; put(localStorage, OPT_KEY, JSON.stringify(state));
      draw(); if (b.dataset.k === "feature") featured();
    });
    draw();
  }

  // Main box: pieces marked `featured: true` in content.js, as a gallery or one random pick per visit.
  let galleryTimer = null;
  function featured() {
    const box = document.querySelector("[data-featured]");
    if (!box || !window.SITE) return;
    clearInterval(galleryTimer);
    const items = window.SITE.writing.filter(w => w.featured);
    const card = w => `<div class="entry"><span class="entry-meta"><span class="entry-date">${esc(w.date)}</span><span class="entry-outlet">${esc(w.outlet)}</span></span><a class="entry-title" href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.title)}</a>${w.dek ? `<p class="entry-dek">${esc(w.dek)}</p>` : ""}</div>`;
    if (root.dataset.feature === "random") {
      const w = items[Math.floor(Math.random() * items.length)];
      box.innerHTML = `<p class="feat-label caps">Featured</p>${card(w)}<p class="feat-note">One of ${items.length} featured pieces, picked at random each visit. <button type="button" class="feat-again">Pick another</button></p>`;
      box.querySelector(".feat-again").addEventListener("click", featured);
      return;
    }
    let i = 0;
    box.innerHTML = `<p class="feat-label caps">Featured</p><div class="slides">${items.map((w, n) => `<div class="slide" ${n ? "hidden" : ""}>${card(w)}</div>`).join("")}</div>
      <div class="gallery-nav"><button type="button" class="gnav" data-step="-1" aria-label="Previous piece">←</button><span class="dots">${items.map((w, n) => `<button type="button" class="dot" data-n="${n}" aria-label="Show ${esc(w.title)}" aria-pressed="${n === 0}"></button>`).join("")}</span><button type="button" class="gnav" data-step="1" aria-label="Next piece">→</button><span class="gcount" aria-live="polite">1 / ${items.length}</span></div>`;
    const slides = [...box.querySelectorAll(".slide")], dots = [...box.querySelectorAll(".dot")], count = box.querySelector(".gcount");
    const show = n => { i = (n + items.length) % items.length; slides.forEach((s, k) => { s.hidden = k !== i; }); dots.forEach((d, k) => d.setAttribute("aria-pressed", String(k === i))); count.textContent = `${i + 1} / ${items.length}`; };
    box.addEventListener("click", e => { const s = e.target.closest("[data-step]"), d = e.target.closest("[data-n]"); if (s) show(i + Number(s.dataset.step)); else if (d) show(Number(d.dataset.n)); });
    // Turns the page every 8 seconds unless the visitor is reading it, using it, or prefers no motion.
    let paused = false; ["mouseenter", "focusin"].forEach(ev => box.addEventListener(ev, () => { paused = true; })); ["mouseleave", "focusout"].forEach(ev => box.addEventListener(ev, () => { paused = false; }));
    const still = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } })();
    if (!still) galleryTimer = setInterval(() => { if (!paused && !document.hidden) show(i + 1); }, 8000);
  }

  // Round 4: one header and footer for every page, like a Jekyll include. The page names itself with <body data-page="...">.
  const NAV = [["writing", "Writing", "r4-writing.html"], ["books", "Books", "r4-books.html"], ["audio", "Audio", "r4-audio.html"], ["newsletter", "Newsletter", "r4-newsletter.html"], ["knitting", "Knitting", "https://sabaimtiaz.github.io/knitting-blog/"], ["about", "About", "r4-about.html"]];
  function siteChrome() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-site-header]").forEach(el => {
      const tag = page === "home" ? "h1" : "p";
      el.innerHTML = `<div class="topbar"><div class="wrap"><span>Round 4 · <strong>${esc(el.dataset.label || "")}</strong> · a mockup</span><a href="index.html">← All rounds</a></div></div>
        <header class="mast"><div class="wrap"><${tag} class="wordmark"><a href="r4-home.html">Saba Imtiaz</a></${tag}><p class="tagline">Journalist, researcher and author</p>
        <nav aria-label="Main"><ul>${NAV.map(([k, label, href]) => `<li><a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}${k === page ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul></nav></div></header>`;
    });
    document.querySelectorAll("[data-site-footer]").forEach(el => {
      el.outerHTML = `<footer><div class="wrap">© Saba Imtiaz · <a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a> · <a href="r4-newsletter.html">Newsletter</a> · <a href="#">RSS</a></div></footer>`;
    });
  }

  function writingPage() {
    const list = document.querySelector("[data-archive]");
    if (!list) return;
    const rows = window.ARCHIVE;
    const axes = { Topic: countBy(rows, r => r.topics), Outlet: countBy(rows, r => r.outlet) };
    const filters = document.querySelector("[data-filters]");
    const line = document.querySelector("[data-result-line]");
    let active = null;
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      const axis = h.startsWith("o-") ? "Outlet" : h.startsWith("t-") ? "Topic" : null;
      const hit = axis && axes[axis].find(([v]) => slug(v) === h.slice(2));
      active = hit ? { axis, value: hit[0] } : null;
    };
    const year = r => (r.date.match(/\d{4}/) || ["Recent"])[0];
    const draw = () => {
      filters.innerHTML = Object.entries(axes).map(([axis, vals]) => `<div class="filter-row"><span class="filter-axis">${axis}</span><div class="chips">${vals.map(([v, n]) => `<button type="button" class="chip" data-axis="${axis}" data-value="${esc(v)}" aria-pressed="${!!active && active.axis === axis && active.value === v}">${esc(v)}<span class="n">${n}</span></button>`).join("")}</div></div>`).join("");
      const shown = rows.filter(r => !active || (active.axis === "Topic" ? r.topics.includes(active.value) : r.outlet === active.value));
      line.innerHTML = active ? `<span>${shown.length} pieces · ${esc(active.value)}</span><button type="button" data-clear>Show everything</button>` : `<span>All ${rows.length} pieces, newest first</span>`;
      const groups = [];
      shown.forEach(r => { const y = r.date === "Recent" ? "Recent" : year(r); const g = groups.at(-1); g && g.y === y ? g.items.push(r) : groups.push({ y, items: [r] }); });
      list.innerHTML = groups.map(g => `<section class="year-group"><div class="year-label">${esc(g.y)}</div><ul>${g.items.map(r => `<li class="entry"><span class="entry-meta"><span class="entry-outlet">${esc(r.outlet)}</span>${r.date !== g.y ? `<span class="entry-date">${esc(r.date)}</span>` : ""}</span><a class="entry-title" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></li>`).join("")}</ul></section>`).join("");
    };
    filters.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      const same = active && active.axis === b.dataset.axis && active.value === b.dataset.value;
      active = same ? null : { axis: b.dataset.axis, value: b.dataset.value };
      history.replaceState(null, "", active ? `#${active.axis === "Outlet" ? "o" : "t"}-${slug(active.value)}` : location.pathname);
      draw();
    });
    line.addEventListener("click", e => { if (e.target.closest("[data-clear]")) { active = null; history.replaceState(null, "", location.pathname); draw(); } });
    window.addEventListener("hashchange", () => { fromHash(); draw(); });
    fromHash(); draw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    siteChrome(); palettes(); options(); outlets(); featured(); writingPage();
    if (window.renderSite) window.renderSite({ latest: Number(document.body.dataset.latestCount || 4) });
  });
})();
