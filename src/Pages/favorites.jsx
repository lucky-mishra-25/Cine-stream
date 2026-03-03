import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../Components/MovieCard";
import MovieGrid from "../Components/MovieGrid";

export default function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="container">
      <h2>My Favorites</h2>

      <MovieGrid>
        {favorites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MovieGrid>
    </div>
  );
}