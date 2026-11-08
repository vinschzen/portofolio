# Vinshent L. Wianata: portfolio

A minimalist, research-paper style portfolio with ASCII animation, RGB-smear page transitions and long-form write-ups for each project. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Run it

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Serve it over http(s) rather than double-clicking the file: the YouTube and Instagram embeds need it.

## Deploy

- **GitHub Pages:** push to GitHub, then Settings, Pages, deploy from the `main` branch, root folder.
- **Vercel / Netlify:** import the repo; framework "Other", no build command, output directory `.`.

## Structure

```
index.html              Home, Work list and CV (one page, hash routes: #home #work #cv)
css/                    base, components, home, motion for index.html; article.css is the work-page
                        style, inlined into every works/*.html (keep them in sync if you restyle)
js/
  data/site.js          ALL home-page content: bio, experience, stack, contact, work index
  lib/                  util, images, diagrams (ETL + AR loop), effects, hero (ASCII EEG)
  main.js               builds the views and routes between them
works/                  ONE SELF-CONTAINED FILE PER WORK (see below)
img/                    your pictures, hot-swappable (see img/README.md)
assets/Vinshent_CV.pdf  the CV behind the download button
```

## Works: one file each

Every file in `works/` is a complete page: HTML shell, styles, written content, figures, image slots and renderer.
Upload a single file to Claude to rewrite or extend that work.

| Work | File |
|---|---|
| Reading intent from brain signals | `works/handlink-eeg.html` |
| From source systems to stakeholder dashboards | `works/etl-pipelines.html` |
| Statistical models against gradient boosting | `works/forecasting.html` |
| Teaching an LLM to read a marketplace | `works/lightning-in-a-bottle.html` |

Inside each file, edit section **1. CONTENT**: `WORK` holds the abstract, pull quote, numbered sections, figures and footnotes. Write `[1]`, `[2]` in a paragraph to cite `WORK.notes[0]`, `notes[1]`. Figures marked `ph:1` use placeholder data until you replace it.
Because each work page carries its own copy of the shared styling, a site-wide restyle means editing `css/` and the CSS block in each work file.
If you rename a work, also update its entry in `js/data/site.js` (`WORKS`).

## Swapping images

Put a file in `img/` with the expected name and it appears; replace the file to swap it. No code changes, and no need to match the extension. The full list is below (also in `img/README.md`).

| File | Used in |
|---|---|
| `apple-1.jpg` | `js/main.js` |
| `apple-2.jpg` | `js/main.js` |
| `apple-3.jpg` | `js/main.js` |
| `bptapera-1.jpg` | `js/main.js` |
| `bptapera-2.jpg` | `js/main.js` |
| `bptapera-3.jpg` | `js/main.js` |
| `code.jpg` | `js/data/site.js` |
| `dashboard.png` | `js/data/site.js` |
| `logo-apple.png` | `index.html`, `js/main.js` |
| `logo-aws.png` | `index.html` |
| `logo-bptapera.png` | `js/main.js` |
| `logo-campus.png` | `index.html` |
| `logo-google.png` | `index.html` |
| `logo-kemenkeu.png` | `js/main.js` |
| `work1_1.png` | `works/handlink-eeg.html` |
| `work1_10.png` | `works/handlink-eeg.html` |
| `work1_11.png` | `works/handlink-eeg.html` |
| `work1_12.png` | `works/handlink-eeg.html` |
| `work1_2.png` | `works/handlink-eeg.html` |
| `work1_3.png` | `works/handlink-eeg.html` |
| `work1_4.png` | `works/handlink-eeg.html` |
| `work1_5.png` | `works/handlink-eeg.html` |
| `work1_6.png` | `works/handlink-eeg.html` |
| `work1_7.png` | `works/handlink-eeg.html` |
| `work2_1.png` | `works/lightning-in-a-bottle.html` |
| `work2_2.png` | `works/lightning-in-a-bottle.html` |
| `work2_3.png` | `works/lightning-in-a-bottle.html` |
| `work2_4.png` | `works/lightning-in-a-bottle.html` |
| `work2_5.png` | `works/lightning-in-a-bottle.html` |
| `work2_6.png` | `works/lightning-in-a-bottle.html` |
| `work_1.mp4` | `works/handlink-eeg.html` |
| `workplace.jpg` | `js/data/site.js` |

## Small tweaks

- **Hide the scrollbar entirely:** in `css/base.css`, change `scrollbar-width: thin` to `none` and delete the `::-webkit-scrollbar` rules.
- **Add a work:** copy any file in `works/`, edit its `WORK`, `NEXT` and file name, then add a line to `WORKS` in `js/data/site.js`.
- **Reduced motion:** all animation switches off for visitors who request it.
