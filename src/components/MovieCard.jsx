import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function MovieCard({ movie }) {
  const { isFav, addFavorite, removeFavorite } = useFavorites();
  const fav = isFav(movie.imdbID);

  const toggleFav = (e) => {
    e.preventDefault();
    fav ? removeFavorite(movie.imdbID) : addFavorite(movie);
  };

  return (
    <Link to={`/movie/${movie.imdbID}`} className="card movie-card">
      {movie.Poster && movie.Poster !== 'N/A' ? (
        <img src={movie.Poster} className="card-media" alt={movie.Title} />
      ) : (
        <div className="card-media">No Poster</div>
      )}
      <div className="card-body">
        <h5 className="card-title">{movie.Title}</h5>
        <p className="card-subtitle">{movie.Year}</p>
        <div className="card-actions">
          <span className="badge">{(movie.Type || 'movie').toUpperCase()}</span>
          <button
            className={`btn btn-sm ${fav ? 'btn-danger' : ''}`}
            onClick={toggleFav}
          >
            {fav ? '♥ Remove' : '♡ Favorite'}
          </button>
        </div>
      </div>
    </Link>
  );
}
