# Frada Bahesna - Personal Portfolio

[![Vue](https://img.shields.io/badge/Vue-3-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-2-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38b2ac?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

My portfolio site: projects, articles, and work experience in one place.

**Live site:** [fbahesna.netlify.app](https://fbahesna.netlify.app)

![Home page of the portfolio](docs/screenshot.webp)

## Features

- Projects grouped into **Apps** and **Tools** tabs, with keyboard support
- Latest articles loaded from Medium, with a fallback link if the feed is unavailable
- Light and dark theme, saved between visits (press `T` to switch)
- Responsive layout for mobile and desktop

## Tech Stack

Vue 3, Vue Router 4, Vite 2, and Tailwind CSS 3.
Hosted on Netlify, with Google Analytics for traffic and RSS2JSON for the Medium feed.

## Getting Started

Requires Node.js 16 or newer.
No environment variables are needed.

```bash
git clone https://github.com/f-bahesna/f-bahesna.github.io.git
cd f-bahesna.github.io
npm install
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Build and publish to GitHub Pages |

## Where to Edit

| Content | File |
| --- | --- |
| Introduction | `src/components/page/Hero.vue` |
| Projects | `src/components/Portfolio.vue` |
| Work experience | `src/view/About.vue` |
| Medium feed | `src/components/MediumArticles.vue` |
| Social links | `src/components/base/Footer.vue` |
| Theme colors | `src/index.css` |

## Contact

[LinkedIn](https://www.linkedin.com/in/fradabahesna) | [GitHub](https://github.com/f-bahesna) | [Medium](https://medium.com/@fradabahesna)
