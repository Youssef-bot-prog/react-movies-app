import React from 'react';
import MovieCard from './MovieCard.jsx';

export default function MovieList({ movies = [] }) {
  if (!movies.length) {
    return <p className="center muted mt-6">No movies to display.</p>;
  }
  return (
    <div className="grid">
      {movies.map((m) => (
        <MovieCard key={m.imdbID} movie={m} />
      ))}
    </div>
  );
}
