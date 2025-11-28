// src/pages/MovieDetail.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import './MovieDetail.css'; // Importando o CSS para a página de detalhes

const MovieDetail: React.FC = () => {
  const { id } = useParams(); // Pegando o ID do filme da URL
  const [movie, setMovie] = useState<any>(null);
  const [trailer, setTrailer] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null); // Estado para erro

  const apiKey = 'b10a4fecbe873bd0e9e9ed5a22232ae7'; // Sua chave da API
  const baseURL = 'https://api.themoviedb.org/3';

  // Função para buscar detalhes do filme e trailer
  const fetchMovieDetails = async () => {
    try {
      const movieResponse = await axios.get(`${baseURL}/movie/${id}`, {
        params: {
          api_key: apiKey,
          language: 'pt-BR',
        },
      });

      const videoResponse = await axios.get(`${baseURL}/movie/${id}/videos`, {
        params: {
          api_key: apiKey,
          language: 'pt-BR',
        },
      });

      setMovie(movieResponse.data);
      if (videoResponse.data.results.length > 0) {
        setTrailer(`https://www.youtube.com/embed/${videoResponse.data.results[0].key}`);
      }
    } catch (error) {
      console.error('Erro ao buscar detalhes do filme:', error);
      setError('Não foi possível carregar os detalhes do filme. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieDetails();
  }, [id]); // Atualiza quando o ID mudar

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
    </div>
  );

  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="movie-detail-container">
      <Link to="/" className="back-btn">Voltar</Link>
      <div className="movie-detail">
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p className="movie-synopsis">{movie.overview}</p>
          <div className="movie-details">
            <p><strong>Gênero:</strong> {movie.genres.map((genre: any) => genre.name).join(', ')}</p>
            <p><strong>Data de Lançamento:</strong> {movie.release_date}</p>
            <p><strong>Avaliação:</strong> {movie.vote_average} / 10</p>
          </div>
        </div>
        <div className="movie-trailer">
          {trailer ? (
            <iframe
              width="100%"
              height="500"
              src={trailer}
              title="Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <p>Trailer não disponível.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
