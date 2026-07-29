# Sashi Balan E — Portfolio (React + MUI)

A single-page React portfolio built with Material UI, including an animated
skills ticker (two rows scrolling in opposite directions).

## Setup

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a `dist/` folder ready to deploy (e.g. Vercel, Netlify).

## Preview the production build

```bash
npm run preview
```

## Project structure

```
portfolio-mui/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx     ← MUI ThemeProvider + CssBaseline setup
    ├── theme.js      ← navy/orange MUI theme
    └── App.jsx       ← the portfolio page content
```

Edit `src/App.jsx` to update your experience, projects, or links.
Edit `src/theme.js` to change colors or typography globally.
