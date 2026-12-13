# Δ Delta — a Slidev theme for technical talks

Graphite and violet, two sharp detail colours, and everything a technical talk needs to show **change**:
before/after panels, inline code diffs and tables that point at the result.

**[Live showcase](https://flaviomili.github.io/delta/)** 

[Talks made with Delta](./TALKS.md)

| Light | Dark |
|---|---|
| ![Cover](docs/screenshots/cover.png) | ![Cover, dark mode](docs/screenshots/dark-cover.png) |
| ![Section slide with image](docs/screenshots/section.png) | ![Section slide with image, dark mode](docs/screenshots/dark-section.png) |
| ![Palette](docs/screenshots/palette.png) | ![Palette, dark mode](docs/screenshots/dark-palette.png) |
| ![Tables with violet column gradient](docs/screenshots/tables.png) | ![Tables with violet column gradient, dark mode](docs/screenshots/dark-tables.png) |
| ![Before/after code panels](docs/screenshots/before-after.png) | ![Before/after code panels, dark mode](docs/screenshots/dark-before-after.png) |
| ![Inline code diffs](docs/screenshots/diffs.png) | ![Inline code diffs, dark mode](docs/screenshots/dark-diffs.png) |

## Use it

In your Slidev deck:

```bash
npm install -D github:FlavioMili/delta
```

It installs as `slidev-theme-delta` (the name Slidev looks for), so in your slides you just write:

```yaml
---
theme: delta
title: My talk
author: Your Name
---
```

Or point at a local clone while you tweak it: `theme: ../delta`.

## Look

- **Palette** ([coolors](https://coolors.co/33312e-d6ff79-ffc46b-f5f3ee-7d53de)) — graphite `#33312e` for structure,
  violet `#7d53de` as the theme colour, lavender `#d8cbef` for the footer, chips and tables,
  and two detail colours used sparingly where something needs to stand out: amber `#ffc46b` (before / removed)
  and lime `#d6ff79` (after / added).
- **Fonts** — Cal Sans for titles, Rubik for text, JetBrains Mono only for code. Loaded from Google Fonts,
  so present online or export to PDF.
- **Code** — night blocks on graphite.

## Light or dark

Light is the default. For a dark deck, add one line to the headmatter:

```yaml
---
theme: delta
colorSchema: dark
---
```

Same roles, warm graphite instead of paper; cover, section and end slides go one step deeper.

Want the audience to choose? `colorSchema: light dark` opens in light and adds a ☾ / ☀ toggle to
Slidev's controls bar (bottom left); `dark light` opens in dark. The [live showcase](https://flaviomili.github.io/delta/)
uses it, so try the toggle there.

## Layouts

| layout | what it is | frontmatter |
|---|---|---|
| `cover` | dark title slide, big title on the top half | `author`, `affiliation`, `event`, `date` |
| `default` | content slide with ruled heading and footer | `section` (shown in the footer) |
| `section` | dark chapter divider | `number`, `image`, `imagePosition`, `caption` |
| `two-cols` | `::header::`, default and `::right::` slots | `ratio` (`1:1`, `3:2`, `2:3`, `5:7`, `7:5`), `divider` |
| `statement` | one big sentence | `note` |
| `end` | closing slide with link buttons and a small “Slidev theme · Delta” signature | `author`, `github`, `linkedin`, `website`, `email`, `signature: false` |

`section` images live in `public/` and are written as `image: /picture.png`.
On the `end` slide give just the handle: `github: user`, `linkedin: handle` (the `/in/` profile),
`website: example.com`; full URLs work too.

## Components and features

- `<BeforeAfter before-label="…" after-label="…">` with `#before` / `#after` slots: amber and lime tabs,
  and the code inside each panel takes its tab's colour.
- `<Callout title="…">` for the one message a slide must deliver.
- **Diff lines** — end a code line with `// [!code ++]` or `// [!code --]` (`#` comments work too).
- **Tables** — a violet gradient, strongest on the last column; an empty header row (`| | |`) is hidden.
- **`zoom:`** in a slide's frontmatter fits dense content; the footer never changes size.
- `<mark>` gives a lime highlighter for the one number that matters.

## Develop

```bash
npm install
npm run dev      # the showcase in slides.md, with hot reload
npm run build    # static site in dist/
```

Every push to `main` rebuilds the showcase and publishes it on GitHub Pages
(`.github/workflows/deploy.yml`).

## Fork it, and tell us about your talk

Forks are encouraged: change the palette, swap the fonts, add layouts. Gave a talk with Delta or a fork?
Get it into [TALKS.md](./TALKS.md): **open an issue** with the title, event and links to the slides or
recording, or **open a pull request** adding one row.

## License

[MIT](./LICENSE) © Flavio Milinanni
