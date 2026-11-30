# Coming Soon (ReactJS + Vite + Tailwind CSS)

Proyek ReactJS untuk halaman **Coming Soon** dan **404 Not Found** bergaya Liquid Glass iOS.

## Struktur Direktori

```text
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── features/
│   │       ├── CountdownTimer/
│   │       │   └── CountdownTimer.jsx
│   │       ├── FloatingElements/
│   │       │   ├── AmbientBackground.jsx
│   │       │   ├── FloatingEasterEgg.jsx
│   │       │   └── FloatingWasteIcons.jsx
│   │       ├── Illustration404/
│   │       │   └── Illustration404Stage.jsx
│   │       └── TypewriterHeading/
│   │           └── TypewriterHeading.jsx
│   ├── hooks/
│   │   ├── useCountdown.js
│   │   └── useCursorParallax.js
│   ├── pages/
│   │   ├── Home/
│   │   │   └── HomePage.jsx
│   │   └── NotFound/
│   │       └── NotFoundPage.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── liquid-glass.css
│   ├── utils/
│   │   └── constants.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Menjalankan Proyek

```bash
npm install
npm run dev
```

## Script Tersedia

- `npm run dev` — Menjalankan server pengembangan Vite di `http://localhost:3000`
- `npm run build` — Membuat bundle produksi ke folder `dist/`
- `npm run preview` — Pratinjau hasil build produksi secara lokal
- `npm run lint` — Memeriksa kode dengan ESLint
