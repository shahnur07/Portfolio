# Shahnur Islam — Full-Stack Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-shahnur07--portfolio.vercel.app-6366f1?style=for-the-badge&logo=vercel&logoColor=white)](https://shahnur07-portfolio.vercel.app/)
[![React](https://img.shields.io/badge/React-18-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)

A modern, responsive full-stack developer portfolio built with **React**, **Vite**, and **Tailwind CSS**. Designed with an **Aurora Obsidian** dark aesthetic, the site pairs a custom interactive HTML5 Canvas circuit background with a modular, data-driven architecture that is ready to scale from static local data to a serverless **Neon Postgres** backend.

### Live Site: [https://shahnur07-portfolio.vercel.app/](https://shahnur07-portfolio.vercel.app/)

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, JavaScript (ES6+), HTML5 Canvas API |
| **Styling & UI** | Tailwind CSS, Custom CSS Variables, Lucide Icons, Intersection Observer Reveal Animations |
| **Contact & Messaging** | Web3Forms REST API (with honeypot spam protection), Direct WhatsApp (`wa.me`) Deep Link |
| **Build & Hosting** | Vite, Vercel (CI/CD via GitHub) |
| **Optional Backend** | Serverless API endpoints + Neon PostgreSQL (`VITE_PORTFOLIO_API_URL`, `VITE_CONTACT_API_URL`) |

---

## Key Features

- **Interactive Signal-Grid Canvas (`DeveloperBackground.jsx`)**: Custom HTML5 Canvas simulation rendering autonomous orthogonal data packets, cursor-reactive grid illumination, and click-triggered pulse waves.
- **Modular Component Architecture**: Clean separation across `Navbar`, `Hero`, `About`, `Projects`, `Contact`, `Footer`, `ScrollProgress`, `BackToTop`, and `Reveal`.
- **Single-Source Content Management**: Update personal details, skill tags, social profiles, and project showcases from one centralized file (`src/data/portfolioData.js`).
- **Low-Latency Contact & Direct Chat**: Submits form inquiries asynchronously via **Web3Forms** with client-side validation, timeout handling, one-click clipboard copy for email/phone, and direct **WhatsApp** messaging.
- **Backend / Neon Postgres Ready**: `src/services/portfolioService.js` operates out of the box with local data and automatically switches to live API endpoints when `VITE_PORTFOLIO_API_URL` or `VITE_CONTACT_API_URL` are configured.

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── favicon.png
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── favicon.png
│   │   └── myimage.JPG
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Contact.jsx
│   │   ├── DeveloperBackground.jsx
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