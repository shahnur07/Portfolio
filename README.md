# Shahnur's Portfolio (React + Vite)

A modern, responsive developer portfolio built with **React** and **Vite**, structured cleanly so content, styling, and backend/database integrations (such as **Neon Postgres**) can be modified or extended easily.

![Portfolio Preview](./public/preview.png)

## Features

- **Component-Based Architecture**: Modular React components (`Navbar`, `Hero`, `About`, `Projects`, `Contact`, `Footer`, `BackToTop`, `ScrollProgress`)
- **Centralized Content Data**: Edit profile details, skills, social links, and projects from a single file (`src/data/portfolioData.js`)
- **Interactive UI**: Category-filtered skills matrix, typewriter hero title, scroll-spy active navigation, copy-to-clipboard email button, and scroll-reveal animations
- **Ready for Backend / Neon Integration**: `src/services/portfolioService.js` works out of the box with local data + FormSubmit and automatically switches to custom API endpoints when `VITE_PORTFOLIO_API_URL` or `VITE_CONTACT_API_URL` are provided in `.env`

## Project Structure

```text
Portfolio/
├── public/
│   ├── favicon.png
│   └── preview.png
├── src/
│   ├── assets/
│   │   ├── favicon.png
│   │   └── myimage.JPG
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Reveal.jsx
│   │   └── ScrollProgress.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   ├── useScrollState.js
│   │   └── useTypewriter.js
│   ├── services/
│   │   └── portfolioService.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

## Zipping to Share With Another Account (Important)

When zipping this folder to upload or transfer:
- **Exclude** `node_modules/` and `dist/` (they are large and regenerated via `npm install` and `npm run build`).
- Keep `package.json`, `package-lock.json`, `index.html`, `vite.config.js`, `.env.example`, `public/`, and `src/`.

## Connecting Neon Postgres Later

Because browser-side React apps must not expose database connection strings (`DATABASE_URL`), connect Neon through a small server/serverless API (for example Vercel Functions, Netlify Functions, or an Express API):
1. Create endpoints such as `GET /api/portfolio` (reading `projects` and `skills` from Neon) and `POST /api/contact` (saving messages to Neon).
2. Set `VITE_PORTFOLIO_API_URL` and `VITE_CONTACT_API_URL` in `.env` (see `.env.example`).
3. `src/services/portfolioService.js` will automatically use those endpoints without requiring component rewrites.
