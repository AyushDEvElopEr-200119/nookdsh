# nook — Brand Guide

**Tagline:** Your Private Escape · **Arabic name:** نوك

Recreated from a compressed screenshot of the design mockup. The logo is a vector
redraw and the colours are sampled or derived. Replace them with the official
files and values when available.

## Logo

| File (`public/brand/`)    | Use                                         |
| ------------------------- | ------------------------------------------- |
| `nook-logo.svg`           | Default wordmark, light backgrounds         |
| `nook-logo-white.svg`     | Dark backgrounds and photos                 |
| `nook-lockup.svg`         | With Arabic name and tagline, light         |
| `nook-lockup-white.svg`   | With Arabic name and tagline, dark          |
| `nook-mark.svg`           | App icon / avatar (the "o" with the sun)    |

`public/favicon.svg` and `public/favicon.ico` use the mark.
In code: `<Logo width={96} />`, with `tone="white"` or `tagline` as needed.

- The sun dot in the second "o" is always amber.
- Keep clear space around the logo of at least the height of the "o" counter.
- Minimum width: wordmark 64px, lockup 180px (the tagline gets unreadable below that).
- Do not stretch, recolour, outline or add effects.
- The Arabic name and tagline in the lockup files are live text, so they depend on
  installed fonts. Convert them to outlines before sending to print.

## Colour

| Role                          | Hex       | CSS token             |
| ----------------------------- | --------- | --------------------- |
| Primary green (buttons, links)| `#02634E` | `--gold-500`          |
| Primary hover / text on tint  | `#014536` | `--gold-700`          |
| Logo green                    | `#0B4A3E` | —                     |
| Deep green (sidebar)          | `#082F27` | `--navy-solid`        |
| Mint tint (selected states)   | `#DCEDE6` | `--gold-100`          |
| Sun amber (accent only)       | `#D98F35` | `--sun` (`bg-sun`)    |
| Ink (text)                    | `#14221E` | `--foreground`        |
| Secondary text                | `#56635F` | `--text-secondary`    |
| Warm off-white (page)         | `#F8F7F3` | `--background`        |
| Border                        | `#E8E6DF` | `--border`            |
| Cancel / destructive          | `#DA383A` | `--danger`            |

Success and warning colours are unchanged, as are third-party airline colours.
The `gold-*` and `navy-*` token names are legacy names from the original theme.
Many components still use hex values directly, so changing a token alone does not
restyle every screen.

## Typography

- **Headings (h1):** DM Serif Display, regular weight
- **Body and UI:** Inter, 300–700

These are close matches for the mockup, not confirmed fonts.

## Voice

Calm, warm and clear. Short sentences, no hype.
