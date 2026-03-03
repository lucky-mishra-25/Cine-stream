import { useState } from "react";
import useMovies from "../hooks/useMovies";
import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import MovieCard from "../Components/MovieCard";
import MovieGrid from "../Components/MovieGrid";
import SearchBar from "../Components/SearchBar";

export default function Home() {
  const [query, setQuery] = useState("");

  // 🔥 Debounce
  const debouncedQuery = useDebounce(query, 500);

  // 🔥 MUST use debouncedQuery here
  const { movies, loading, hasMore, setPage } =
    useMovies(debouncedQuery);

  const loadMore = () => {
    if (hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  const lastElementRef = useInfiniteScroll(loadMore, loading);

  return (
    <div className="container">
      <SearchBar query={query} setQuery={setQuery} />

      <MovieGrid>
        {movies.map((movie, index) => {
          if (index === movies.length - 1) {
            return (
              <div ref={lastElementRef} key={movie.id}>
                <MovieCard movie={movie} />
              </div>
            );
          }
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </MovieGrid>

      {loading && <p className="loading">Loading...</p>}
    </div>
  );
}