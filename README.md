# Thomistic Cardinal Virtues Assessment

A private, in-browser self-assessment of prudence, justice, fortitude, and temperance, following St. Thomas Aquinas in the *Summa Theologica* II-II. One hundred statements, client-side scores, and a PDF report. Answers stay in memory for the open page only. Nothing is sent to a server, saved in `localStorage`, or written to a cookie.

## Run locally

From this directory:

```bash
python3 -m http.server 8080
```

Open http://localhost:8080. No build step and no install. Opening `index.html` directly also works, because the scripts and PDF library are local files.

Check the item bank, score bands, and PDF page count with:

```bash
node scripts/verify.mjs
```

## Take the assessment

Answer each statement from 1 (strongly disagree) to 5 (strongly agree), for who you actually are, not for who you hope to be. The statements are shuffled into a new order each time the assessment is started, and that order stays fixed until you finish or start over. A click moves you forward. Back returns one question at a time, and you can keep going back to revise. On a keyboard, arrow keys move between answers and Enter continues. Every item has to be answered before the report is created.

The PDF downloads when you finish. If the browser blocks that download, use the link on the confirmation page. Leaving or refreshing the page clears the answers.

## Edit the wording

Item text, the reverse-score flag, and the Summa citation for each item live in `js/questions.js`. Keep 25 items on each virtue. `reverse: true` means agreement counts as less of the virtue.

Report paragraphs live in `js/report-templates.js`. Each virtue and each part has a high description and a low description. Both are printed. The citation under a paragraph is the place to check the wording against the *Summa*.

Score bands live in `js/scoring.js` (`bandFor`). If you change the cutoffs, update the same numbers in the reading guide in `js/report-templates.js` and on the start page in `js/app.js`.

This wording is a first draft for review. It is a close paraphrase of Aquinas, not a substitute for reading the questions cited in the report.

## Scoring

Each answer is an integer from 1 to 5. A reverse-worded item is scored as `6 - answer`. A virtue score is the mean of its 25 item scores. A part score is the mean of the items tagged with that part. Means are rounded to two decimals, and the band is taken from that rounded value:

- Low: below 2.50
- Average: 2.50 through 3.50
- High: above 3.50

There are no percentiles.

## Deploy on GitHub Pages

The site is the repository root. Paths to CSS, scripts, and `vendor/pdf-lib.min.js` are relative, so the site works at a project URL such as `https://erstorts.github.io/cardinal-virtue-test/`. `.nojekyll` tells GitHub Pages to publish the files as they are.

1. Open https://github.com/erstorts/cardinal-virtue-test/settings/pages
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set the branch to **main** and the folder to **/ (root)**.
4. Save.

GitHub builds the site and shows the URL on that same settings page. The first build often takes a minute or two. The public address is:

https://erstorts.github.io/cardinal-virtue-test/

After the files load, the assessment does not make further network requests. `pdf-lib` is MIT licensed. See `vendor/pdf-lib-LICENSE.txt`.

## Deviations from the PRD

- The item bank is a JavaScript file rather than JSON, so the page works when opened as a file and not only from a server.
- Each sitting shuffles the 100 statements once, at the start. Scoring still uses each item's id, so the order does not change the result. Back and Next move through that same shuffled order.
- Back can be used repeatedly, so an earlier answer can be revised. It is not limited to a single undo.
- A mouse click on an answer moves to the next question. Keyboard users move with the arrow keys and continue with Enter or Next.
- The confirmation page shows the four virtue scores and the part scores, in addition to the PDF. That display is still only in memory.
- Constructs are not labeled while you answer, so the label does not coach the response. The report names them.
- Bands use the mean rounded to two decimals, so the printed number and the band cannot disagree.
- High and low descriptions are both printed, under separate headings, and the result line states the band that matches the average.
- Attack and endurance are the two acts of fortitude (ST II-II, Q.123, a.6). Magnanimity, patience, and perseverance are potential parts included with them, as the plan asked. The report says so.
- Shamefacedness is described, with Aquinas, as a praiseworthy passion rather than a virtue in the strict sense (Q.144).
- A few justice items express "do good" through acts Aquinas treats nearby, including restitution and truth owed to another. Temperance items touch food, drink, sex, speech, dress, and recreation, and are scored under shamefacedness or honesty.
- The items separate temperance from intemperance, and magnanimity from pusillanimity. They do not separately score insensibility (Q.142) or presumption (Q.130). The report notes that.
- System fonts are used, and pdf-lib is stored in the repository, so the assessment does not fetch fonts or a PDF library after the page is open.
- The PDF has no images. Page numbers, a running head, and Summa citations are included.
