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
| `site.js` | The movable line, the wall of frames, and the number that fills with dots |
| `cv_ishraque_zaman_borshon.pdf` | The full CV. Replace the file and keep the name |
| `resume_ishraque_zaman_borshon.pdf` | The one-page resume. Replace the file and keep the name |

To preview on your computer, open `index.html` in a browser.

## Add the award photo

1. Save the photo as `images/awards/ame-homecoming-2026.jpg`. Landscape, 1200 x 800 pixels, under 300 KB.
2. In `cv.html`, find "To show the award photo" and follow the note.

For a second photo, copy the `<figure>` block and use the same size.

## Where the pictures come from

- **Crystal** (`crystal.webp`, `counts.svg`): a multislice HAADF-STEM simulation (abTEM, 200 kV) of a five-metal spinel oxide nanoparticle, run for this site and colored amber. The numbers are the metal atoms in each column, counted from the same atomic model. It is not a figure from a paper.
- **Wall of frames** (`frames.webp`, `answers.svg`): 60 simulated HRTEM frames and their label maps from the [project's sample data](https://github.com/vyurkivua/Deep-Learning-SEI-GBs), scaled down.
- **Battery frame** (`frame.webp`, `frame-names.svg`): frame `Li2O-6-17_LiOH1-10_match9_0` from the same data. The names are set inside the labeled grains, along each grain's own lattice rows.
- **34,321** (`number.png`, and `number-phone.png` for phones): exactly 34,321 dots, set as 286 x 120 and one more (156 x 220 and one more on phones). Large dots draw the number. 308 of them are amber.
- **Solar concentrator** (`solar-dish.webp`): Fig. 1(b) of the *Solar Energy* paper. Photo by Dr. Shivam Kumar.

## Fonts

Libre Caslon Condensed and Libre Franklin, both under the SIL Open Font License (see `fonts/`).
