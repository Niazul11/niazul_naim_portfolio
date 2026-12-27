# niazulnaim.pages.dev

My portfolio: [niazulnaim.pages.dev](https://niazulnaim.pages.dev)

[![CI](https://github.com/Niazul11/niazul_naim_portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Niazul11/niazul_naim_portfolio/actions/workflows/ci.yml)

One page in English and Bangla. A side panel keeps my photo, the menu and the links in view, and takes the colour of the project on screen.

The dengue part shows 1,018 dots, one for each patient in my thesis. They split into dengue positive and dengue negative, and choosing a symptom shows how common it was in each group.

## How the dots work

- `src/study.ts` holds the totals from the [published dataset](https://doi.org/10.17632/t2h5528tc4.1) and works out where every dot goes. Only totals are used, not single patients' answers.
- `src/PatientDots.tsx` draws the dots on a canvas and moves them from one arrangement to the next.
- On a phone the two groups sit one above the other. If the visitor has asked their device for less motion, the dots change place without moving.

## Files

| File | What it does |
|---|---|
| `src/content.ts` | All text in English and Bangla, and the links |
| `src/App.tsx` | The page |
| `src/index.css` | The colour of each section, type and layout |
| `src/sections.ts` | Sends links from the old pages, such as `/work`, to the right section |
| `src/site.test.ts` | Tests for the numbers, the dots, both languages and the files |

Built with React, TypeScript and Vite. The typeface is Anek, which has matching Latin and Bangla letters.

## Run it

```bash
npm install
npm run dev
```

The site opens at `http://localhost:3000`. Before pushing, run `npm run lint`, `npm test` and `npm run build`.

## Contact

[niajulnaim@gmail.com](mailto:niajulnaim@gmail.com) · [LinkedIn](https://www.linkedin.com/in/niazulnaim)

The text, photo and CV belong to Md. Niazul Islam Naim.
