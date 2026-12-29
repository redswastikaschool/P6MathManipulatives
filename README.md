# P6MathManipulatives

Digital maths manipulatives and printable journals for Primary 6, in one website.

**Website:** https://redswastikaschool.github.io/P6MathManipulatives/

| Chapter | Files |
|---|---|
| 1 Fractions | `chapters/fractions.*`, `journals/fractions.js`, `journals/mp/fractions.js`, `journals/lp/fractions.js` |
| 2 Ratio | `chapters/ratio.*`, `journals/ratio.js`, `journals/mp/ratio.js`, `journals/lp/ratio.js` |
| 3 Percentage | `chapters/percentage.*`, `journals/percentage.js`, `journals/mp/percentage.js`, `journals/lp/percentage.js` |
| 4 Angles | `chapters/angles.*`, `journals/angles.js`, `journals/mp/angles.js`, `journals/lp/angles.js` |
| 5 Circles | `chapters/circles.*`, `journals/circles.js`, `journals/mp/circles.js`, `journals/lp/circles.js` |
| 6 Volume | `chapters/volume.*`, `journals/volume.js`, `journals/mp/volume.js`, `journals/lp/volume.js` |
| 7 Average | `chapters/average.*`, `journals/average.js`, `journals/mp/average.js`, `journals/lp/average.js` |
| 8 Algebra | `chapters/algebra.*`, `journals/algebra.js`, `journals/mp/algebra.js`, `journals/lp/algebra.js` |

`index.html`, `home.css` and `app.js` are the home page and the chapter menu. `journal.css` sets how the journals look and print.

## Link straight to one part

Add one of these to the end of the website address:

- `#circles` opens a chapter
- `#circles-area-of-a-circle` opens one manipulative
- `#journals` opens the list of journals, `#circles-menu` the list of manipulatives in a chapter
- `#circles-journal-b` opens the HP Journal B
- `#circles-journal2-b` opens the MP Journal B
- `#circles-journal3-b` opens the LP Journal B

## Three sets of journals

All three sets cover the same lessons.

- **HP** has worked examples, harder guided steps and a challenge page.
- **MP** has worked examples, guided steps and practice.
- **LP** has a warm-up, smaller steps and examples that are done for you.

Each journal has two to four A4 pages, with a box for working only where pupils have to work something out. Questions with the steps printed as blanks have no box. Fractions word problems also have a box for a diagram, and equivalent ratios are written downwards with the × or ÷ on both sides.

All three sets have a **Show answers** button. The first HP journals are kept in `journals/original` and open from a link under the list of journals (`#journals-original`). When answers are showing, printing gives the answer key.

## Home page

The home page, the chapter pages and the lists use the same look as ClassNest (`home.css`). The text is in `app.js` (`landing`, `TOUR` and `ASK`). The pictures in `shots/` are photographs of this site.

## Rich tasks

`tasks/<chapter>.js` holds one open task for each chapter, for all three sets: two A4 pages for pupils and one page of teacher notes. `#tasks` opens the list and `#circles-task` opens one task. **Show teacher notes** also shows the answers, and printing then includes both.

## PDFs for printing

The print and export buttons use files in `pdf/`, such as `pdf/ratio-hp-a.pdf`, `pdf/ratio-hp-all-answers.pdf` and `pdf/ratio-task.pdf`. They are made from the site's own pages, so make them again after changing a journal or a rich task.

## After any change

Change the number after `?v=` in `index.html` (3 places). Browsers then load the new files instead of old saved ones.

© 2027 Jasper Ang
