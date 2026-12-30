# Portfolio website

This is my personal portfolio. It has my experience, projects, skills and a way to reach me.

Live site: https://portfolio-website-k6db22.amplify.app

## Built with

- React 19 and TypeScript
- React Router 8 (framework mode, pre-rendered, no server)
- Vite 8, with vite-imagetools for resizing photos to AVIF and WebP
- Plain CSS with color tokens for dark and light themes
- oxlint and Prettier
- AWS Amplify for hosting

## Running it locally

You need Node 22.22 or newer.

```bash
npm install
npm run dev
```

Other commands:

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run build`   | Type checks and builds the site into `build/client` |
| `npm run preview` | Serves the built site                               |
| `npm run lint`    | Runs oxlint                                         |
| `npm run format`  | Formats the code with Prettier                      |

## Folder layout

```
src/
  components/
    layout/     navbar, footer, section wrapper
    sections/   one file per section of the page
    ui/         shared pieces like buttons, cards and the timeline
  data/         all the text content: experience, projects, skills, links
  hooks/        theme, scroll spy, scroll progress
  routes/       home page and not found page
  styles/       color tokens, global styles, shared classes
  assets/       photos and project screenshots
public/         favicon and resume
```

## How I put it together

- Content lives in `src/data`, separate from the components. To add a project, I add an object in `projects.ts` and the grid adjusts on its own.
- Cards, buttons and headings are shared, so a style change happens in one place.
- The home page is pre-rendered at build time, so the text shows up before JavaScript loads.
- If your device has "reduce motion" turned on, the site skips the animations.

## Deployment

Amplify builds and deploys on every push to `main`. The settings are in `amplify.jsonc`. It publishes `build/client`, and unknown addresses fall back to the "Page not found" page.
