# Daytwan Shirley · Prompt Engineer

Static portfolio for [daytwan.com](https://daytwan.com/). The cream and cobalt
poster opens onto the DonutNews editions, C++ projects, background, and contact
details. The site uses HTML, CSS, and a small browser script. There is no build step.

## Preview

From this directory, run

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:4173/).

## Editing the site

- Edit the text and links in `index.html`. The magazine covers and the reading list
  follow the same order so hovering a title brings its cover forward.
- Add C++ entries as native `details` elements. Project descriptions, navigation,
  and contact links work with JavaScript disabled.
- `script.js` adds the mobile menu, Denver time, email copying, and the 1–4
  shortcuts for Work, C++ Projects, About, and Contact. Older links to `#proof`
  and `#practice` open Projects and About.
- `styles.css` includes layouts for phones and wide screens and respects reduced
  motion. Anton and DM Sans are [bundled locally](assets/FONT-LICENSES.md).
- The résumé is `assets/resume.pdf`. The three issue covers come from the
  [DonutNews](https://news.donutmath.com/) publication. The computer and disk
  illustrations are original ImageGen assets optimized for WebP.

See [deployment notes](DEPLOYMENT.md) for the static file list and preview checks.
