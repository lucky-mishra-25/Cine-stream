import { useEffect, useState } from "react";
import { fetchPopularMovies, searchMovies } from "../services/tmdb";

export default function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  // Reset when query changes
  useEffect(() => {
    setMovies([]);
    setPage(1);
  }, [query]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const trimmedQuery = query?.trim();

        let data;

        if (trimmedQuery) {
          console.log("Searching:", trimmedQuery);
          data = await searchMovies(trimmedQuery, page);
        } else {
          console.log("Fetching popular movies");
          data = await fetchPopularMovies(page);
        }

        setMovies((prev) => [...prev, ...data.results]);
        setHasMore(page < data.total_pages);
      } catch (err) {
        console.error("ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query, page]);

  return { movies, loading, hasMore, setPage };
}