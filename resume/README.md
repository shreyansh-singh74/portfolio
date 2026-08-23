# Resume

Source of truth for `public/resume.pdf`, which the site serves at `/resume.pdf` and
links from `components/features/HeroSection.tsx`.

## Build

```bash
cd resume
xelatex resume.tex               # XeLaTeX, NOT pdflatex
cp resume.pdf ../public/resume.pdf
```

**It must be XeLaTeX** (or `latexmk -xelatex`). The template uses `fontspec` and
`\setmainfont`, neither of which pdflatex supports.

On Arch, install the toolchain with pacman — this is a system dependency, not a
JS one, so bun/pnpm play no part:

```bash
sudo pacman -S texlive-xetex texlive-latex texlive-latexrecommended \
               texlive-latexextra texlive-fontsrecommended
```

`texlive-latexextra` provides `fontawesome5`; `texlive-fontsrecommended` provides
TeX Gyre Termes. The font is picked at build time via `\IfFontExistsTF` — real
Times New Roman if you have it (`ttf-ms-fonts` from the AUR), TeX Gyre Termes
otherwise, which is a metrically-identical clone. Both look the same.

Alternatively compile on Overleaf with **Menu → Compiler → XeLaTeX**, download the
PDF, and drop it at `public/resume.pdf`. No local install needed.

**`public/resume.pdf` is committed on purpose.** Vercel builds with pnpm and has no
TeX toolchain, so it cannot compile this file. The PDF is a deliberately versioned
build artifact — regenerate and commit it in the same change as any `.tex` edit.
If it is missing, `/resume.pdf` falls through to `app/not-found.tsx` and the site
shows a 404. No dev-server restart is needed once the file exists — Next serves
`public/` off disk, so a browser refresh is enough.

## Before it goes out

1. **One page.** If it spills, trim in this order: FastCRUD bullet 2 → Obsin bullet 3
   → Karma Niyati bullet 1 → Enpointe bullet 3. Do not drop below 10pt or below
   0.45in margins to force the fit — an unreadably dense page fails differently.
2. **`pdftotext resume.pdf -`** — this is the closest proxy for what an ATS reads.
   Check for zero mid-word hyphens, no stray glyphs before "GitHub", and sections in
   the intended order.
3. **Click every link**, including both project `Live` links. A dead link on a resume
   costs more than a missing one.

## Two things that are not style preferences

- **Hyphenation is off** (`\hyphenpenalty=10000`, `\exhyphenpenalty=10000`). With it
  on, LaTeX broke words across lines and the PDF text layer contained `fol-lowing`,
  `im-proving`, `effi-ciency` — exactly what a parser or a copy-paste extracts. Text
  is still justified; `\tolerance` and `\emergencystretch` let TeX absorb the slack
  in the spaces instead. Do not delete these four lines to "fix" loose spacing —
  reword the bullet instead.
- **`biblatex` and `hologo` were removed.** `biblatex` had
  `\addbibresource{citations.bib}`, and there is no `citations.bib` in this repo and
  no publications section, so the build fails on it. `hologo` was loaded but never
  used.

**Known trade-off, deliberately accepted:** `fontawesome5` is still in use for the
`\faGithub` / `\faExternalLinkAlt` glyphs. They look good, but they extract as a
stray letter — `pdftotext` renders the project headers as `a GitHub | Live`. The
link *text* still extracts fine, so this is cosmetic rather than a parse failure.
Drop the two `\fa...` commands if you ever want a perfectly clean text layer.

## Keeping the site in sync

The resume and `lib/data/` say the same things in the same words, on purpose — they
drifted apart once already. When you change a bullet here, change its twin in:

- `lib/data/experience.ts` — Enpointe, Karma Niyati, Shastra Coding Club
- `lib/data/projects.ts` — TalkFlow, FastCRUD, Obsin
- `constants/index.ts` — `TECH_STACK`, if the skills lines change
