import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import MovieDetails from './pages/MovieDetails.jsx';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext.jsx';

function Header() {
  const { favorites } = useFavorites();
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/">React Movies</Link>
        <nav className="nav-links">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/favorites">Favorites ({favorites.length})</Link>
        </nav>
      </div>
    </header>
  );
}

function FavoritesPage() {
  const { favorites } = useFavorites();
  return (
    <div className="container">
      <h1 className="mb-4">♥ Favorites</h1>
      {favorites.length === 0 ? (
        <p className="muted">You have not added any favorites yet.</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((m) => (
            <Link key={m.imdbID} to={`/movie/${m.imdbID}`} className="card">
              {m.Poster && m.Poster !== 'N/A' ? (
                <img src={m.Poster} className="card-media" alt={m.Title} />
              ) : (
                <div className="card-media">No Poster</div>
              )}
              <div className="card-body">
                <h5 className="card-title">{m.Title}</h5>
                <p className="card-subtitle">{m.Year}</p>
                <div className="card-actions">
                  <span className="badge">{(m.Type || 'movie').toUpperCase()}</span>
                  <span className="muted">View →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:imdbID" element={<MovieDetails />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </FavoritesProvider>
  );
}
