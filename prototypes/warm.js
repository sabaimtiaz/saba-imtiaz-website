// Round 2 helpers: colour switcher, outlet list, and the Writing page.
// Load in <head> (not deferred) so a saved palette applies before the page paints.
(() => {
  const KEY = "saba-palette";
  const PALETTES = [["rose", "Rose"], ["sage", "Sage"], ["delft", "Delft blue"], ["night", "Night"]];
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch {} };
  const saved = read();
  if (PALETTES.some(([k]) => k === saved)) root.dataset.palette = saved;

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
    const all = countBy(rows.filter(r => r.outlet !== "Other"), r => r.outlet);
    document.querySelectorAll("[data-outlets]").forEach(el => {
      const limit = Number(el.dataset.limit || all.length);
      const showCount = el.dataset.counts === "true";
      el.innerHTML = all.slice(0, limit).map(([o, n]) => `<li><a href="writing.html#o-${slug(o)}">${esc(o)}</a>${showCount ? `<span class="count">${n}</span>` : ""}</li>`).join("");
      const note = el.parentElement.querySelector("[data-outlets-note]");
      if (note) note.innerHTML = limit < all.length ? `…and ${all.length - limit} more. <a href="writing.html">All ${rows.length} pieces →</a>` : `<a href="writing.html">All ${rows.length} pieces, by outlet and topic →</a>`;
    });
    document.querySelectorAll("[data-outlet-total]").forEach(el => { el.textContent = all.length; });
    document.querySelectorAll("[data-piece-total]").forEach(el => { el.textContent = rows.length; });
    const years = rows.map(r => +(r.date.match(/\d{4}/) || [9999])[0]);
    document.querySelectorAll("[data-first-year]").forEach(el => { el.textContent = Math.min(...years); });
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
    palettes(); outlets(); writingPage();
    if (window.renderSite) window.renderSite({ latest: Number(document.body.dataset.latestCount || 4) });
  });
})();
