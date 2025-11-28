// src/pages/Favorites.tsx
import React, { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import axios from 'axios';

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    // Recuperar filmes favoritos do LocalStorage
    const favoriteMovies = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(favoriteMovies);

    // Buscar detalhes dos filmes favoritos
    const fetchFavoriteMovies = async () => {
      const movieDetails = await Promise.all(
        favoriteMovies.map(async (movieId: number) => {
          const response = await axios.get(
            `https://api.themoviedb.org/3/movie/${movieId}`,
            {
              params: {
                api_key: 'b10a4fecbe873bd0e9e9ed5a22232ae7',
                language: 'pt-BR',
              },
            }
          );
          return response.data;
        })
      );
      setMovies(movieDetails);
    };

    fetchFavoriteMovies();
  }, []);

  return (
    <div className="favorites-container">
      <h1>Meus Filmes Favoritos</h1>
      <div className="movie-list">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              imageUrl={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              movieId={movie.id}
            />
          ))
        ) : (
          <p>Você ainda não tem filmes favoritos.</p>
        )}
      </div>
    </div>
  );
};

export default Favorites;
