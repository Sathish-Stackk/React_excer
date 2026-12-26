
import React, { useState } from "react";

function MovieWatchlist() {
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("All");

  const addMovie = () => {
    if (!movie.trim()) return;

    setMovies(prev => [
      ...prev,
      { id: Date.now(), name: movie, watched: false }
    ]);

    setMovie("");
  };

  const toggleWatched = id => {
    setMovies(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, watched: !item.watched }
          : item
      )
    );
  };

  const filtered = movies.filter(item =>
    filter === "All" ||
    (filter === "Watched" && item.watched) ||
    (filter === "Pending" && !item.watched)
  );

  return (
    <div>
      <h2>Movie Watchlist</h2>

      <input
        value={movie}
        onChange={e => setMovie(e.target.value)}
        placeholder="Enter movie name"
      />

      <button onClick={addMovie}>Add Movie</button>

      <select
        value={filter}
        onChange={e => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Watched</option>
        <option>Pending</option>
      </select>

      {filtered.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>
          <button onClick={() => toggleWatched(item.id)}>
            {item.watched ? "Watched ✓" : "Mark Watched"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default MovieWatchlist;
