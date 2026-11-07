// Shared content for the three prototypes. Titles, outlets, descriptions and
// URLs come from the captured site in data/. The `form` value on each piece is
// a first guess for Saba to correct; the old site never recorded it.
// `featured: true` puts a piece in the homepage's main box (gallery or random pick).
window.SITE = {
  bio: "I'm an independent journalist, author, and researcher, and I write about culture, human rights, religion, food, and urban life. I've reported features from Jordan, Lebanon, the United Arab Emirates, Pakistan, and Afghanistan, and I'm currently based in the Netherlands.",
  contact: "saba[@]mm.st",
  writing: [
    { featured: true, title: "‘A woman should be ambitious – but she should come back home and cook food’", outlet: "Vittles", url: "https://www.vittlesmagazine.com/p/a-woman-should-be-ambitious-but-she", date: "2026", form: "Longform", topics: ["Food"], dek: "A history of Pakistani women’s cooking through the decades." },
    { title: "Book Review: Famesick by Lena Dunham", outlet: "Dunya Digital", url: "https://dunyadigital.co/books/book-review-famesick-by-lena-dunham?utm_source=sabaimtiaz&utm_medium=email&utm_campaign=books-spring-2026", date: "Spring 2026", form: "Essays", topics: ["Culture & Books"] },
    { title: "Broken Record", outlet: "Dunya Digital", url: "https://dunyadigital.co/blog/category/brokenrecord", date: "Ongoing", form: "Columns", topics: ["Culture & Books"], dek: "A regular column at Dunya Digital." },
    { title: "Cookbooks in Translation", outlet: "Vittles", url: "https://www.vittlesmagazine.com/p/cookbooks-in-translation", date: "2025", form: "Essays", topics: ["Food", "Culture & Books"], dek: "For Vittles’ Too Many Cookbooks supplement." },
    { featured: true, title: "The Irrepressible Natasha Noorani", outlet: "Dunya Digital", url: "https://dunyadigital.co/blog/the-irrepressible-natasha-noorani", date: "March 2025", form: "Longform", topics: ["Profiles & Interviews"], dek: "She knows how to make her way onto our playlists, and to make absolute earworms out of songs." },
    { title: "The Vittles Christmas Guide", outlet: "Vittles", url: "https://www.vittlesmagazine.com/p/the-vittles-christmas-gift-guide-a13", date: "2024", form: "Essays", topics: ["Food"] },
    { title: "Eid Cakes are the Ultimate Dinner Present in Pakistan", outlet: "Goya", url: "https://www.goya.in/blog/eid-cakes-are-the-ultimate-dinner-present-in-pakistan", date: "April 29, 2022", form: "Reportage", topics: ["Food", "Religion"], dek: "A look at Pakistan’s tradition of gifting Eid cakes, what it signifies, and how that has changed over the years." },
    { title: "Spicy Things, Crunchy Things", outlet: "Vittles", url: "https://vittles.substack.com/p/spicy-things-crunchy-things", date: "July 5, 2021", form: "Longform", topics: ["Food"], dek: "The story of Karachi’s fast food." },
    { featured: true, title: "An Elegy for Karachi’s Empress Market", outlet: "Roads & Kingdoms", url: "https://roadsandkingdoms.com/2020/empress-market-karachi/", date: "Jan 9, 2020", form: "Essays", topics: ["Food"], dek: "The dismantling of Karachi’s markets and informal shops threatens the survival of the very people that make it a city." },
    { title: "In Karachi, a Biryani for Hundreds to Celebrate the Full Moon", outlet: "SAVEUR", url: "https://www.saveur.com/story/travel/purnima-temple-karachi-pakistan/", date: "Dec 27, 2019", form: "Reportage", topics: ["Food", "Religion"], dek: "How one priest churns out cauldrons of food for Purnima, an auspicious day in the Hindu faith." },
    { title: "A Plague of Flies Descends on Karachi: ‘They’re Hounding People’", outlet: "The New York Times", url: "https://www.nytimes.com/2019/08/29/world/asia/karachi-flies-pakistan.html", date: "Aug 29, 2019", form: "Reportage", topics: [], dek: "Pakistan’s biggest city had heavy rains, bad drainage and a garbage problem — and now, bugs are everywhere." },
    { title: "‘People think we’re from another planet’: meet Karachi’s female cyclists", outlet: "The Guardian", url: "https://www.theguardian.com/cities/2019/jun/26/people-think-were-from-another-planet-meet-karachis-female-cyclists?CMP=share_btn_tw", date: "June 26, 2019", form: "Reportage", topics: ["Profiles & Interviews"] },
    { featured: true, title: "Forever prisoners: were a father and son wrongly ensnared by America’s war on terror?", outlet: "The Guardian", url: "https://www.theguardian.com/news/2018/dec/13/saifullah-uzair-paracha-guantanamo-bay-al-qaida-war-on-terror", date: "Dec 13, 2018", form: "Longform", topics: [], dek: "Saifullah Paracha, the oldest prisoner in Guantánamo Bay, will probably die in detention without ever being charged. His son is currently in a US prison. Both have been in custody for almost 15 years, accused of aiding al-Qaida. But did they?" },
    { title: "A New Generation Redefines What It Means to Be a Missionary", outlet: "The Atlantic", url: "https://www.theatlantic.com/international/archive/2018/03/young-missionaries/551585/?utm_source=gltw", date: "March 8, 2018", form: "Reportage", topics: ["Religion"], dek: "Traditionally, the West sent Christian missionaries to evangelize in the Global South. In 2018, should it be the other way around?" },
    { featured: true, title: "Hindu Today, Muslim Tomorrow: Forced Conversions in Pakistan", outlet: "The Atlantic", url: "https://www.theatlantic.com/international/archive/2017/08/hindu-muslim-pakistan/536238/?utm_source=atltw", date: "Aug 14, 2017", form: "Reportage", topics: ["Religion"], dek: "On forcible conversions in Pakistan and the impact on Pakistan’s Hindu population." },
    { title: "How to Write About Authoritarians Without Getting Arrested", outlet: "Literary Hub", url: "http://lithub.com/how-to-write-about-authoritarians-without-getting-arrested/", date: "May 8, 2017", form: "Essays", topics: ["Culture & Books"], dek: "On the neverending search for facts in Pakistani fiction." },
    { title: "Losing My Hair Made Me Recognize Everything I Have", outlet: "Racked", url: "https://www.racked.com/2017/5/26/15647200/female-hair-loss-privilege", date: "May 26, 2017", form: "Essays", topics: ["Style"], dek: "Haircare, I realized with every debit card charge, is a matter of privilege." }
  ],
  // The "Written for" box shows these names, in this order. Edit the list to change it.
  // Starts from the publications in the old site's menu, plus three recent ones.
  writtenFor: ["The New York Times", "The Guardian", "The Atlantic", "BBC", "SAVEUR", "Roads & Kingdoms", "Literary Hub", "Marie Claire", "Vittles", "Dunya Digital"],
  audio: [
    { title: "Notes on a Scandal", outlet: "Podcast, co-hosted with Tooba Masood-Khan", url: "https://podcasts.apple.com/gb/podcast/notes-on-a-scandal/id1599754925", date: "2021–2022", dek: "On the life and death of the poet Mustafa Zaidi." },
    { title: "The Sandwich That Ate Pakistan", outlet: "The Trip / Roads & Kingdoms", url: "http://roadsandkingdoms.com/the-trip-podcast/", date: "2018" },
    { title: "A reporter’s guide to Karachi", outlet: "BBC", url: "http://www.bbc.co.uk/programmes/p020gknj", date: "BBC" },
    { title: "Sindhi music on the streets of Karachi", outlet: "BBC", url: "http://www.bbc.co.uk/programmes/p0232qrd", date: "BBC" }
  ],
  books: [
    { title: "Society Girl", subtitle: "A Tale of Sex, Lies, and Scandal", detail: "Co-authored. Roli Books & Liberty Publishing, 2024", url: "https://societygirlbook.com", cover: "img/society-girl.jpg", linkLabel: "societygirlbook.com" },
    { title: "Karachi, You’re Killing Me!", subtitle: "A novel", detail: "Penguin Random House India, 2014. Adapted as the film Noor (2017)", url: "https://sabaimtiaz.com/khibook", cover: "img/kykm.jpg", linkLabel: "About the book", page: "r4-book-karachi.html" }
  ],
  newsletter: {
    name: "Notes from NL",
    blurb: "A 2000s-style blog masquerading as a newsletter: notes, takes, thoughts on living in the Netherlands, lists of books.",
    archive: "https://buttondown.com/sabaimtiaz/archive",
    // In the real site these load from Buttondown's RSS feed when the page opens.
    posts: [
      { title: "it's a doll! it's a duck! it's cake!", url: "https://buttondown.com/sabaimtiaz/archive/its-a-doll-its-a-duck-its-cake/", date: "Oct 7, 2026" },
      { title: "feel good wednesday links", url: "https://buttondown.com/sabaimtiaz/archive/feel-good-wednesday-links/", date: "Sep 16, 2026" },
      { title: "“the buried half of my body”", url: "https://buttondown.com/sabaimtiaz/archive/the-buried-half-of-my-body/", date: "Sep 7, 2026" },
      { title: "August // last days of summer (?)", url: "https://buttondown.com/sabaimtiaz/archive/august-last-days-of-summer/", date: "Aug 25, 2026" }
    ]
  },
  knitting: { blog: "https://sabaimtiaz.github.io/knitting-blog/" }
};

// Small render helpers. Each prototype supplies the containers and its own CSS.
(() => {
  const S = window.SITE;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const link = (url, text, cls = "") => `<a class="${cls}" href="${esc(url)}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;

  const entry = w => `<li class="entry">
      <span class="entry-meta"><span class="entry-date">${esc(w.date)}</span><span class="entry-outlet">${esc(w.outlet)}</span></span>
      ${link(w.url, esc(w.title), "entry-title")}
      ${w.dek ? `<p class="entry-dek">${esc(w.dek)}</p>` : ""}
      ${w.form ? `<span class="entry-form">${esc(w.form)}</span>` : ""}
    </li>`;

  const fill = (sel, html) => document.querySelectorAll(sel).forEach(el => { el.innerHTML = html; });

  window.renderSite = (opts = {}) => {
    const latestCount = opts.latest ?? 6;
    fill("[data-latest]", S.writing.slice(0, latestCount).map(entry).join(""));
    fill("[data-lead]", entry(S.writing[0]));
    fill("[data-latest-after-lead]", S.writing.slice(1, latestCount).map(entry).join(""));
    fill("[data-recent]", S.writing.filter(w => !w.featured).slice(0, latestCount).map(entry).join(""));
    fill("[data-latest-cards]", S.writing.slice(0, latestCount).map(w => `<div class="card"><ul>${entry(w)}</ul></div>`).join(""));
    fill("[data-audio]", S.audio.map(entry).join(""));
    fill("[data-newsletter-posts]", S.newsletter.posts.map(p => `<li class="nl-post">${link(p.url, esc(p.title))}<span class="nl-date">${esc(p.date)}</span></li>`).join(""));
    // Round 4 pages link each book to its page on the new site; earlier rounds link to the old site.
    const bookHref = b => (document.body.dataset.bookPages && b.page) || b.url;
    fill("[data-books]", S.books.map(b => `<article class="book">
        <a class="book-cover" href="${esc(bookHref(b))}"${/^https?:/.test(bookHref(b)) ? ' target="_blank" rel="noopener"' : ""}><img src="${esc(b.cover)}" alt="Cover of ${esc(b.title)}" loading="lazy"></a>
        <div class="book-text"><h3 class="book-title">${esc(b.title)}</h3><p class="book-sub">${esc(b.subtitle)}</p><p class="book-detail">${esc(b.detail)}</p>${link(bookHref(b), esc(b.linkLabel) + " →", "book-link")}</div>
      </article>`).join(""));
    fill("[data-bio]", esc(S.bio));
    fill("[data-contact]", esc(S.contact));

    // Browse: three independent ways to slice the same list.
    const browse = document.querySelector("[data-browse]");
    const list = document.querySelector("[data-browse-list]");
    if (browse && list) {
      const axes = {
        Form: [...new Set(S.writing.map(w => w.form))],
        Topic: [...new Set(S.writing.flatMap(w => w.topics))],
        Outlet: [...new Set(S.writing.map(w => w.outlet))]
      };
      let active = null;
      const matches = w => !active || (active.axis === "Form" ? w.form === active.value : active.axis === "Topic" ? w.topics.includes(active.value) : w.outlet === active.value);
      const draw = () => {
        browse.innerHTML = Object.entries(axes).map(([axis, values]) => `<div class="browse-row"><span class="browse-axis">${axis}</span><div class="browse-chips">${values.map(v => `<button type="button" class="chip" aria-pressed="${active && active.axis === axis && active.value === v}" data-axis="${axis}" data-value="${esc(v)}">${esc(v)}</button>`).join("")}</div></div>`).join("");
        const shown = S.writing.filter(matches);
        list.innerHTML = shown.map(entry).join("");
        const count = document.querySelector("[data-browse-count]");
        if (count) count.textContent = active ? `${shown.length} of ${S.writing.length} pieces · ${active.value}` : `All ${S.writing.length} pieces`;
      };
      browse.addEventListener("click", e => {
        const b = e.target.closest(".chip"); if (!b) return;
        const next = { axis: b.dataset.axis, value: b.dataset.value };
        active = active && active.axis === next.axis && active.value === next.value ? null : next;
        draw();
      });
      draw();
    }

    document.querySelectorAll("form[data-signup]").forEach(f => f.addEventListener("submit", e => {
      e.preventDefault();
      const note = f.querySelector("[data-signup-note]");
      if (note) note.textContent = "Mockup only: on the real site this signs you up through Buttondown.";
    }));
  };
})();
