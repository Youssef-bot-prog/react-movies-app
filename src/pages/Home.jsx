import React, { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import MovieList from '../components/MovieList.jsx';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'thewdb';
const API_URL = 'https://www.omdbapi.com/';

export default function Home() {
  const [query, setQuery] = useState('Batman');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMovies = async (q) => {
    try {
      setLoading(true);
      setError(null);
      const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(q)}&type=movie&page=1`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || 'No results found.');
      }
    } catch (e) {
      setError('Failed to fetch movies.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchMovies(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container">
      <div className="page-header mb-4">
        <h1 className="m-0">🎬 Movie Finder</h1>
        <SearchBar onSearch={(q) => { setQuery(q); searchMovies(q); }} initialValue={query} />
      </div>

      {loading && <p className="center">Loading...</p>}
      {error && <div className="alert alert-warning">{error}</div>}
      {!loading && !error && <MovieList movies={movies} />}
    </div>
  );
}
