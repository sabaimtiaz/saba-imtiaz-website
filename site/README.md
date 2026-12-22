# Editing the website

Everything on the site comes from the files in this folder. Edit a file on GitHub, save it ("Commit changes"), and GitHub rebuilds the site. The new version is usually live within two minutes. You can watch the rebuild in the repository's **Actions** tab: a green tick means it worked, a red cross means something in the last edit needs fixing.

## Add a new piece of writing

1. Open the `_writing` folder.
2. Open any existing piece, copy its contents, then go back and choose **Add file → Create new file**.
3. Name the file with the year and a few words of the title, ending in `.md`, for example `2026-my-new-piece.md`.
4. Paste and change the details:

```yaml
---
title: "The title of the piece"
outlet: "The Guardian"
link: "https://www.theguardian.com/..."
date: 2026-11-20
date_label: "November 20, 2026"
subtitle: "One line about the piece, shown in italics."
topics: ["Food", "Culture & Books"]
form: ""
featured: false
---
```

What each line does:

- **title**: the headline as it should appear.
- **outlet**: the publication. Spell it exactly as other pieces do (`The New York Times`, not `NYT`), so its filter on the Writing page includes the new piece.
- **link**: the address of the published article.
- **date**: used for sorting, written year-month-day. If you only know the year, use the 1st of January and say so in `date_label`.
- **date_label**: the date as visitors see it, for example `"2026"`, `"March 2026"` or `"Spring 2026"`. Leave it as `""` to show no date.
- **subtitle**: optional. Leave it as `""` if you don't want one.
- **topics**: any of `Food`, `Religion`, `Culture & Books`, `Style`, `Profiles & Interviews`. A new name creates a new topic button on the Writing page.
- **form**: not shown yet. Fill it in (`essay`, `reportage`, `longform`, `column`, `fiction`) when you want those sections.
- **featured**: `true` puts the piece in the gallery at the top of the homepage. Keep it to about five.

Keep the quotation marks and the `---` lines. The newest pieces appear under "Recent writing" on the homepage, on the Writing page and in the RSS feed by themselves.

## Other things you might change

| To change | Edit |
|---|---|
| The "Publications" list on the homepage | `_data/written_for.yml`. Names show in the order listed. |
| Books (homepage and Books page) | `_data/books.yml` |
| The *Karachi, You're Killing Me!* page: buy links, reviews, interviews | The lists at the top of `books/karachi-youre-killing-me.html` |
| Podcasts, radio pieces, interviews | One file each in `_audio`, in the same style as `_writing` |
| Your bio | `about.html` (the full bio) and the About box in `index.html` (the homepage) |
| Fellowships and awards | The list at the top of `about.html` |
| Contact address, tagline, newsletter and Instagram links | `_config.yml` |

The newsletter boxes fill themselves from Buttondown, so new letters appear without any editing here.

## Things to check from the move

- Six recent pieces have no date on the old site. Each has a comment in its file. Search the `_writing` folder for "Date not on the old site".
- 44 older pieces have no subtitle. Search for `subtitle: ""` to find them.
- Many links on the *Karachi* book page date from 2014 and may no longer work.

## For whoever maintains the code

- Jekyll 4.4 on Ruby 4.0, built by `.github/workflows/pages.yml` (GitHub Actions), not GitHub's built-in Pages builder, which is stuck on Jekyll 3.
- Preview on your own computer: `bundle install`, then `bundle exec jekyll serve`, then open http://localhost:4000.
- Fonts are served from `assets/fonts`, so visitors' browsers never contact Google.
- `redirects/` keeps the old Squarespace addresses working (`/nyt`, `/food`, `/khibook` and so on).
