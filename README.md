<div align="center">

# ZipLinks

**A URL shortener where one link can open a different page in each country.**

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7_SSR-CA4245?logo=reactrouter&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0EA5E9?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
![Azure](https://img.shields.io/badge/Deployed_on-Azure-0078D4)

[**Live demo**](https://zip-links.vercel.app) · [Backend repo](https://github.com/ragav2005/zip-links-api) · [Quick start](#quick-start)

<br>

<img src="docs/home.png" alt="ZipLinks home page with a signpost pointing visitors from India, Germany and everywhere else to different stores" width="900">

</div>

## About

Share one short link, and visitors from India can land on your `.in` store, visitors from Germany on your `.de` store, and everyone else on your `.com`. A dashboard shows how many people clicked, from which countries and on which devices.

I built it as a full-stack project. This repo is the server-rendered React frontend, and the Express and MongoDB API is in [zip-links-api](https://github.com/ragav2005/zip-links-api).

## Features

- **Short links** with a custom name or a generated code
- **Geo links** with a separate destination per country and a default for everyone else
- **Analytics** for clicks, unique visitors, devices, countries and top links
- **Accounts** with sign-up, protected pages and an editable profile
- **Responsive dark interface** that works from phones to desktops

| Geo links | Dashboard |
| :---: | :---: |
| ![A geo link with separate pages for India, Germany and Japan](docs/geo-links.png) | ![Dashboard with click trends and a device breakdown](docs/dashboard.png) |

<p align="center"><sub>Screenshots use sample data.</sub></p>

## Highlights

- **Redirects don't wait for analytics.** The API sends the visitor on first and records the click in the background. If the country lookup takes longer than 2 seconds, geo links fall back to the default page.
- **Pages and short links share one domain.** A single routing pattern in `vercel.json` separates `/dashboard` from `/my-link`. The dev server reuses it, and the build fails if a new page could be mistaken for a short link.
- **Nothing gets lost at sign-in.** A link pasted on the home page is still there after creating an account, and signing in returns you to the page you wanted.
- **Failures are handled in one place.** A shared API client covers expired sessions, network errors and server messages, and every data page has loading, empty and retry states.

## Tech stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, React Router 7 with server-side rendering |
| Styling | Tailwind CSS 4, shadcn/ui, Radix UI |
| State and charts | Zustand, Recharts |
| Backend | Node.js, Express 5, MongoDB, JWT ([separate repo](https://github.com/ragav2005/zip-links-api)) |
| Hosting | Vercel (frontend), Azure Container Apps (API) |

## Quick start

You need Node.js 20.19 or newer and the [API](https://github.com/ragav2005/zip-links-api#quick-start) running on port 5500.

```bash
git clone https://github.com/ragav2005/zip-links.git
cd zip-links
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

| Variable | Description |
| --- | --- |
| `VITE_NODE_URI` | Address of the API |
| `VITE_SITE_URL` | Address of this site, used to build short links |

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start with hot reload |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Check types |

## Project structure

```
app/
├── components/   # Shared UI
├── lib/          # API client and helpers
├── pages/        # Home, sign in, sign up, links, geo links, dashboard
├── routes/       # Route modules and page titles
├── stores/       # Auth state
└── types/        # Shared types
```

<details>
<summary><strong>Deploying your own copy</strong></summary>

<br>

1. Set `VITE_NODE_URI` and `VITE_SITE_URL` before building. They are built into the app, and the build stops if one is missing.
2. In `vercel.json`, change `destination` to your own API address.
3. Add your site address to `CORS_ORIGINS` in the API.

When you add a top-level page, add its name to the reserved words in `vercel.json` and in the API's `config/validators.js`.

A `Dockerfile` is included for running the app elsewhere. Short links rely on the rewrite in `vercel.json`, so another host needs an equivalent rule.

</details>

---

<p align="center">
  Built by <a href="https://github.com/ragav2005">ragav2005</a>
</p>
