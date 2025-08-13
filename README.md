# React Movies App (Vite + React Router + OMDb)

A simple movie search application built with **Vite + React** that fetches data from the **OMDb API**.
It demonstrates React fundamentals, component reusability, routing, basic state management with hooks,
and a bonus **Favorites** feature persisted in `localStorage` via Context.

## ✨ Features
- Home page with a **SearchBar** to query movies
- Results rendered as **MovieCard** in a **MovieList**
- **Movie Details** page via **React Router**
- **Reusable components**: `SearchBar`, `MovieCard`, `MovieList`
- **useState** and **useEffect** for state and data fetching
- Props for passing data between components
- Basic styling using **plain CSS** (no frameworks)
- **Favorites** (bonus): Context + localStorage

## 🛠 Tech Stack
- Vite, React 18, React Router v6
- Plain CSS (no frameworks)
- OMDb API (https://www.omdbapi.com/)

## 🔑 API Key
Create a `.env` file in the project root with:
```env
VITE_OMDB_API_KEY=your_key_here
```
You can register for a free key at http://www.omdbapi.com/apikey.aspx.
For quick demos you *may* try `thewdb` (not guaranteed). A `.env.example` is included.

## 🚀 Getting Started
```bash
# 1) Install dependencies
npm install

# 2) Copy and edit environment variables
cp .env.example .env
#    then replace the demo key with your real key in .env

# 3) Run the dev server
npm run dev

# 4) Build for production
npm run build

# 5) Preview the build (optional)
npm run preview
```

## 🧭 Project Structure
```text
react-movies-app/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── context/
    │   └── FavoritesContext.jsx
    ├── components/
    │   ├── MovieCard.jsx
    │   ├── MovieList.jsx
    │   └── SearchBar.jsx
    ├── pages/
    │   ├── Home.jsx
    │   └── MovieDetails.jsx
    └── styles/
        └── global.css
```

## 🧪 Notes
- The app initially searches for **Batman** on load (easy smoke-test).
- Network or API errors show a friendly alert.
- Posters handle `N/A` responses gracefully.
- Favorites are stored under the `favorites` key in localStorage.

## 📄 License
MIT
