import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const fetchPopularMovies = async (page = 1) => {
  const { data } = await api.get("/movie/popular", {
    params: {
      api_key: API_KEY,
      page,
    },
  });
  return data;
};

export const searchMovies = async (query, page = 1) => {
  const { data } = await api.get("/search/movie", {
    params: {
      api_key: API_KEY,
      query,
      page,
    },
  });
  return data;
};

console.log("API KEY:", API_KEY);