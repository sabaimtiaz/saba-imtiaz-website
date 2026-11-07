// Three small enhancements. Each page works without them: the gallery shows its first piece,
// the Writing page lists everything, and the newsletter boxes link to the archive.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const prefersStill = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

  // Homepage gallery: arrows, dots, and a turn every 8 seconds unless the visitor is reading or using it.
  function gallery(box) {
    const slides = [...box.querySelectorAll(".slide")];
    const nav = box.querySelector(".gallery-nav");
    if (slides.length < 2 || !nav) return;
    nav.hidden = false;
    const dots = [...nav.querySelectorAll(".dot")], count = nav.querySelector(".gcount");
    let i = 0, paused = false;
    const show = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.hidden = k !== i; });
      dots.forEach((d, k) => d.setAttribute("aria-pressed", String(k === i)));
      count.textContent = `${i + 1} / ${slides.length}`;
    };
    nav.addEventListener("click", e => {
      const step = e.target.closest("[data-step]"), dot = e.target.closest("[data-n]");
      if (step) show(i + Number(step.dataset.step)); else if (dot) show(Number(dot.dataset.n));
    });
    ["mouseenter", "focusin"].forEach(ev => box.addEventListener(ev, () => { paused = true; }));
    ["mouseleave", "focusout"].forEach(ev => box.addEventListener(ev, () => { paused = false; }));
    if (!prefersStill()) setInterval(() => { if (!paused && !document.hidden) show(i + 1); }, 8000);
  }

  // Newsletter boxes: the latest letters from Buttondown's RSS feed.
  async function newsletter(list) {
    try {
      const res = await fetch(list.dataset.feed);
      if (!res.ok) return;
      const xml = new DOMParser().parseFromString(await res.text(), "application/xml");
      const items = [...xml.querySelectorAll("item")].slice(0, Number(list.dataset.limit || 3));
      if (!items.length) return;
      const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
      list.innerHTML = items.map(it => {
        const title = it.querySelector("title")?.textContent || "", link = it.querySelector("link")?.textContent || "";
        const d = new Date(it.querySelector("pubDate")?.textContent || "");
        return `<li class="nl-post"><a href="${esc(link)}">${esc(title)}</a>${isNaN(d) ? "" : `<span class="nl-date">${fmt.format(d)}</span>`}</li>`;
      }).join("");
    } catch { /* keep the link to the archive */ }
  }

  // Writing page: narrow the list by topic or publication. The choice is kept in the address (#o-the-guardian).
  function writing(root) {
    const entries = [...root.querySelectorAll("[data-archive] .entry")];
    const groups = [...root.querySelectorAll(".year-group")];
    const filters = root.querySelector("[data-filters]"), line = root.querySelector("[data-result-line]");
    const tally = key => {
      const m = new Map();
      entries.forEach(e => (e.dataset[key] ? e.dataset[key].split("|") : []).forEach(v => { if (v) m.set(v, (m.get(v) || 0) + 1); }));
      return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    };
    const axes = [["t", "Topic", tally("topics")], ["o", "Outlet", tally("outlet")]];
    const slugOf = new Map(entries.flatMap(e => [[e.dataset.outlet, e.dataset.outletSlug], ...e.dataset.topics.split("|").filter(Boolean).map((t, k) => [t, e.dataset.topicSlugs.split("|")[k]])]));
    let active = null;
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1)), axis = axes.find(([k]) => h.startsWith(k + "-"));
      const value = axis && axis[2].map(([v]) => v).find(v => slugOf.get(v) === h.slice(2));
      active = value ? { key: axis[0], value } : null;
    };
    const matches = e => !active || (active.key === "o" ? e.dataset.outlet === active.value : e.dataset.topics.split("|").includes(active.value));
    const draw = () => {
      filters.innerHTML = axes.map(([k, label, vals]) => `<div class="filter-row"><span class="filter-axis">${label}</span><div class="chips">${vals.map(([v, n]) => `<button type="button" class="chip" data-k="${k}" data-v="${esc(v)}" aria-pressed="${!!active && active.key === k && active.value === v}">${esc(v)}<span class="n">${n}</span></button>`).join("")}</div></div>`).join("");
      let shown = 0;
      entries.forEach(e => { const ok = matches(e); e.hidden = !ok; if (ok) shown++; });
      groups.forEach(g => { g.hidden = !g.querySelector(".entry:not([hidden])"); });
      line.innerHTML = active ? `<span>${shown} pieces · ${esc(active.value)}</span><button type="button" data-clear>Show everything</button>` : `<span>All ${entries.length} pieces, newest first</span>`;
    };
    const setHash = () => history.replaceState(null, "", active ? `#${active.key}-${slugOf.get(active.value)}` : location.pathname);
    filters.hidden = false;
    filters.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      active = active && active.key === b.dataset.k && active.value === b.dataset.v ? null : { key: b.dataset.k, value: b.dataset.v };
      setHash(); draw();
    });
    line.addEventListener("click", e => { if (e.target.closest("[data-clear]")) { active = null; setHash(); draw(); } });
    window.addEventListener("hashchange", () => { fromHash(); draw(); });
    fromHash(); draw();
  }

  document.querySelectorAll("[data-gallery]").forEach(gallery);
  document.querySelectorAll("[data-newsletter-feed]").forEach(newsletter);
  document.querySelectorAll("[data-writing]").forEach(writing);
})();
