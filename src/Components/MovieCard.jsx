import React, { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((m) => m.id === movie.id);

  return (
    <div className="movie-card">
      <img
        loading="lazy"
        src={
          movie.poster_path
            ? `${IMAGE_BASE}${movie.poster_path}`
            : "https://via.placeholder.com/500x750"
        }
        alt={movie.title}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.slice(0, 4)}</p>
        <p>⭐ {movie.vote_average}</p>
      </div>

      <button
        className="favorite-btn"
        onClick={() => toggleFavorite(movie)}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default React.memo(MovieCard);