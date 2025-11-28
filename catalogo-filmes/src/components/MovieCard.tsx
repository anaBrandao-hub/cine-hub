// src/components/MovieCard.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface MovieCardProps {
  title: string;
  imageUrl: string;
  movieId: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ title, imageUrl, movieId }) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  // Adicionamos a Função para adicionar/remover filme dos favoritos
  const toggleFavorite = () => {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      
      favorites = favorites.filter((id: number) => id !== movieId);
    } else {
      
      favorites.push(movieId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={title} />
      <div className="movie-info">
        <h3>{title}</h3>
        <Link to={`/movie/${movieId}`} className="btn-details">
          Ver Detalhes
        </Link>
        <button
          onClick={toggleFavorite}
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        >
          {isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
