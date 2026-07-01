import axios from "axios";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_TMDB_API_URL || import.meta.env.VITE_API_URL,
  params: {
    language: "es-PE",
    api_key: import.meta.env.VITE_TMDB_API_KEY || undefined,
  },
});

httpClient.interceptors.request.use((config) => {
  const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
