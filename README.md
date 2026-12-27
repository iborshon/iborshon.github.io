# iborshon.github.io

Personal site of Ishraque Zaman Borshon: https://iborshon.github.io

Plain HTML and one stylesheet. There is no build step. Edit a file, commit it to `main`, and GitHub Pages publishes it.

| File | What it is |
| --- | --- |
| `index.html` | Homepage |
| `research.html` | Projects |
| `publications.html` | Papers and talks |
| `cv.html` | Education, experience, awards, teaching |
| `style.css` | All colors, sizes and spacing, listed at the top of the file |
| `cv_ishraque_zaman_borshon.pdf` | The CV that every link points to. Replace the file and keep the name |

To preview on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000

## Add the award photo

1. Save the photo as `images/awards/ame-homecoming-2026.jpg`. Landscape, 1200 x 800 pixels, under 300 KB.
2. In `cv.html`, find "To show the award photo" and follow the note.

For a second photo, copy the `<figure>` block and use the same size.

## Change a figure

Each microscopy figure is two square images side by side: the picture, then what can be read from it.

| Figure | Picture | Reading |
| --- | --- | --- |
| High-entropy oxides | `images/heo-image.webp` | `images/heo-reading.svg` |
| Battery interphase | `images/sei-image.webp` | `images/sei-reading.svg` |

Replace a picture with a square image of 1200 x 1200 pixels and keep the file name, or change the name in `index.html` and `research.html`.

Where the pictures come from:

- **Battery interphase**: frame `Li2O-6-17_LiOH1-10_match9_0` and its label map from the [project's sample data](https://github.com/vyurkivua/Deep-Learning-SEI-GBs). The names in the reading are set inside the labeled grains, along each grain's own lattice rows.
- **High-entropy oxides**: a multislice HAADF-STEM simulation (abTEM, 200 kV) of a five-metal spinel nanoparticle, run for this site. The numbers are counted from the same atomic model. It is not a figure from the paper.
- **Solar receiver**: Fig. 1(b) of the *Solar Energy* paper.

## Fonts

STIX Two Text and Libre Franklin, both under the SIL Open Font License (see `fonts/`).
