# iborshon.github.io

Personal site of Ishraque Zaman Borshon: https://iborshon.github.io

Plain HTML, one stylesheet and one small script. There is no build step. Edit a file, commit it to `main`, and GitHub Pages publishes it.

| File | What it is |
| --- | --- |
| `index.html` | Homepage |
| `research.html` | Projects |
| `publications.html` | Papers and presentations |
| `cv.html` | Education, experience, awards, teaching |
| `style.css` | All colors and sizes, listed at the top of the file |
| `sitemap.xml`, `robots.txt` | The list of pages for search engines |
| `site.js` | The movable line, the wall of frames, and the number that fills with dots |
| `cv_ishraque_zaman_borshon.pdf` | The full CV. Replace the file and keep the name |
| `resume_ishraque_zaman_borshon.pdf` | The one-page resume. Replace the file and keep the name |

To preview on your computer, open `index.html` in a browser.

## Event photos and paper pictures

- **Talks** (`publications.html`): `images/talks/`. The large Boston photo is 1500 x 1000 pixels, the two Arizona photos 1000 x 750. A talk without a photo gets its city in large type instead: copy a `<div>` inside `<section class="cities black">`.
- **Papers** (`publications.html`): `images/papers/`. Each picture links to its paper. A paper without a picture needs nothing. If a picture comes from the publisher, add its credit and license to the note under the list.
- **Award** (`cv.html`): `images/awards/ame-award-2026.jpg`, 1000 x 1194 pixels.
- **Numbers** (`cv.html`): four figures that also appear in the text of the site. Update both together.

Keep each photo under 300 KB. In the Boston photo, the poster of another group behind the speaker was put out of focus.

## Search engines

- Each page has its own title and description at the top of the file. Keep the name in both.
- The block marked `application/ld+json` repeats facts from the page for search engines. When an award, a paper or a profile link changes on the page, change it there too.
- After a change to a page, set its date in `sitemap.xml`. A new page needs a new line there.
- Awards are listed in full on `cv.html` only. The amber band on the homepage, under Selected work, names the newest three and the papers. The top of `cv.html` names the newest three too.

## Where the pictures come from

The four tall pictures in `images/work/` (Selected work on the homepage) are cut from the site's own pictures: the crystal, one battery frame, and the solar dish photo by Dr. Shivam Kumar. The borehole layouts are drawn as examples.

- **Crystal** (`crystal.webp`, `counts.svg`): a multislice HAADF-STEM simulation (abTEM, 200 kV) of a five-metal spinel oxide nanoparticle, run for this site and colored amber. The numbers are the metal atoms in each column, counted from the same atomic model. It is not a figure from a paper.
- **Wall of frames** (`frames.webp`, `answers.svg`): 60 simulated HRTEM frames and their label maps from the [project's sample data](https://github.com/vyurkivua/Deep-Learning-SEI-GBs), scaled down.
- **Battery frame** (`frame.webp`, `frame-names.svg`): frame `Li2O-6-17_LiOH1-10_match9_0` from the same data. The names are set inside the labeled grains, along each grain's own lattice rows.
- **34,321** (`number.png`, and `number-phone.png` for phones): exactly 34,321 dots, set as 286 x 120 and one more (156 x 220 and one more on phones). Large dots draw the number. 308 of them are amber.
- **Solar concentrator** (`solar-dish.webp`): Fig. 1(b) of the *Solar Energy* paper. Photo by Dr. Shivam Kumar.
- **Paper pictures** (`images/papers/`): `oxides.webp` is cut from the crystal above, half image and half label. `solar.webp` is the solar concentrator photo on amber. `abstract-grain-boundaries.webp` is the graphical abstract on the paper's ScienceDirect page, whole and unchanged, © 2026 Elsevier B.V. `abstract-battery.webp` is the overview figure on the Deep-Learning-SEI code page, whole and unchanged.

## Fonts

Libre Caslon Condensed and Libre Franklin, both under the SIL Open Font License (see `fonts/`).
