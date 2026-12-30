# 0xkhingx: SWE × ML Portfolio

> Machine learning, human touch.

Personal portfolio of **Ogundele Oluwadamilare (0xkhingx)**, a software engineer working across full-stack web and machine learning: bioinformatics & ML research, production NLP/classification models, and the web apps that ship them.

**Live:** https://0xkhingx.cv

## What's inside

| Route | Content |
|---|---|
| `/` | Intro, a moving strip of featured work, rows for the rest, experience, latest writing |
| `/work` | Every product with a screenshot, more projects, side builds |
| `/work/[slug]` | Case studies |
| `/playbook` | Concept and interaction work as short looping clips |
| `/writing` | Markdown posts (rendered with syntax highlighting), shareable links |
| `/contact` | Redirects to the footer contact block; booking opens Cal.com |

Featured builds:

- **[Matchday](https://github.com/0xkhingx/football-prediction)**: fair-play football predictor (tuned XGBoost, 0.985 log-loss on a 1,752-match locked test), live at [matchdayfate.vercel.app](https://matchdayfate.vercel.app)
- **[nigerian-lang-classifier](https://github.com/0xkhingx/nigerian-lang-classifier)**: tells English, Yoruba, Igbo, Hausa and Pidgin apart: 97.1% on Wikipedia text it never saw (GlotLID 95.2%)
- **[mnist-nn-scratch](https://github.com/0xkhingx/mnist-nn-scratch)**: 2-layer neural net from scratch in NumPy, benchmarked against PyTorch
- **[MoodMix](https://github.com/0xkhingx/Moodmix)**: reads your mood from voice or text and finds matching Spotify tracks (Electric Sheep Africa capstone), live at [themoodmix.vercel.app](https://themoodmix.vercel.app)
- **[Yggdrasil](https://github.com/0xkhingx/yggdrasil)**: turns any topic into a growing tree of lessons, used by 78 people across campus, live at [yggdrasil-two.vercel.app](https://yggdrasil-two.vercel.app)

## Tech stack

- **Web:** TypeScript, Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Content:** Markdown + gray-matter, remark/rehype pipeline, Shiki highlighting
- **Integrations:** Cal.com booking embed, Vercel Analytics
- **ML & data (across featured work):** Python, NumPy, scikit-learn, XGBoost, PyTorch

## Run it locally

Requires Node 20+.

```bash
npm ci
npm run dev      # http://localhost:3000
```

```bash
npm run lint     # eslint
npx tsc --noEmit # typecheck (strict mode)
npm run build    # production build
```

## Content workflow

- Writing posts live in `src/content/posts/` as Markdown; metadata helpers in `src/lib/` (`posts.ts`, `post-utils.ts`, `markdown.ts`).
- Project/experience data lives in `src/data/` (`projects.ts`, `experience.ts`, `showcase.ts`, `side-builds.ts`, `playbook.ts`, `socials.ts`): edit data, not markup, to update the site.
- Booking link is a single source of truth in `src/data/booking.ts` (`CAL_LINK`).

## Deploy

Deploys to Vercel on every push to `master`. No extra config, see `next.config.ts`.

## Contact

- Email: [0xkhingx@gmail.com](mailto:0xkhingx@gmail.com)
- GitHub: [@0xkhingx](https://github.com/0xkhingx) · LinkedIn: [0xkhingx](https://www.linkedin.com/in/0xkhingx) · X: [@0xkhingx](https://x.com/0xkhingx)

## License

MIT, see [LICENSE](LICENSE).
