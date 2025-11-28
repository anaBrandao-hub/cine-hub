// src/components/MovieCard.tsx
import React from 'react';

interface MovieCardProps {
  title: string;
  imageUrl: string;
  genre: string;
}

const MovieCard: React.FC<MovieCardProps> = ({ title, imageUrl, genre }) => {
  return (
    <div className="movie-card">
      <img src={imageUrl} alt={title} />
      <div className="movie-info">
        <h3>{title}</h3>
        <p>{genre}</p>
      </div>
    </div>
  );
};

export default MovieCard;
