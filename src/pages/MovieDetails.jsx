import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'thewdb';
const API_URL = 'https://www.omdbapi.com/';

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isFav, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const url = `${API_URL}?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Not found');
        }
      } catch (e) {
        setError('Failed to fetch details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [imdbID]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="alert alert-danger">{error}</div></div>;
  if (!movie) return null;

  const fav = isFav(movie.imdbID);
  const toggleFav = () => (fav ? removeFavorite(movie.imdbID) : addFavorite({
    Title: movie.Title,
    Year: movie.Year,
    Poster: movie.Poster,
    imdbID: movie.imdbID,
    Type: movie.Type || 'movie'
  }));

  return (
    <div className="container">
      <div className="page-header mb-3">
        <Link to="/" className="btn btn-ghost">← Back</Link>
        <button className={`btn ${fav ? 'btn-danger' : ''}`} onClick={toggleFav}>
          {fav ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
        </button>
      </div>

      <div className="details">
        <div>
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} className="poster" alt={movie.Title} />
          ) : (
            <div className="poster-fallback">No Poster</div>
          )}
        </div>
        <div>
          <h2 className="mb-1">{movie.Title}</h2>
          <p className="muted mb-3">{movie.Year} • {movie.Rated} • {movie.Runtime}</p>
          <div className="stack">
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Plot:</strong> {movie.Plot}</p>
            <p><strong>Language:</strong> {movie.Language}</p>
            <p><strong>Country:</strong> {movie.Country}</p>
            <p><strong>Awards:</strong> {movie.Awards}</p>
          </div>
          <div className="mt-3" style={{display:'flex', flexWrap:'wrap', gap:'8px'}}>
            {(movie.Ratings || []).map((r, idx) => (
              <span key={idx} className="badge">{r.Source}: {r.Value}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
