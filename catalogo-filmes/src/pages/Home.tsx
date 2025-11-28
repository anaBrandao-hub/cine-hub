// src/pages/Home.tsx
import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import './Home.css';

const Home: React.FC = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Ação'); // Categoria selecionada
  const [loading, setLoading] = useState<boolean>(true);

  const apiKey = 'b10a4fecbe873bd0e9e9ed5a22232ae7'; // Sua chave da API
  const baseURL = 'https://api.themoviedb.org/3';

  const genres = [
    { id: 28, name: 'Ação' },
    { id: 35, name: 'Comédia' },
    { id: 18, name: 'Drama' },
    { id: 878, name: 'Ficção Científica' },
    { id: 27, name: 'Terror' },
    { id: 10749, name: 'Romance' },
    { id: 10752, name: 'Guerra' },
    { id: 10751, name: 'Família' },
  ];

  // Função para buscar filmes de cada gênero
  const fetchMovies = async (genreId?: number) => {
    try {
      const genreFilter = genreId || genres.find(g => g.name === selectedCategory)?.id;

      const response = await axios.get(`${baseURL}/discover/movie`, {
        params: {
          api_key: apiKey,
          language: 'pt-BR',
          with_genres: genreFilter,
          page: 1,
        },
      });
      setMovies([{ genre: selectedCategory, movies: response.data.results }]); // Atualiza a lista de filmes
      setLoading(false); // Termina o carregamento
    } catch (error) {
      console.error('Erro ao buscar filmes:', error);
      setLoading(false);
    }
  };

  // Função para mudar a categoria selecionada
  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  // Usando useMemo para memorizar a lista de filmes filtrados
  const filteredMovies = useMemo(() => {
    return movies.filter((section) => section.genre === selectedCategory);
  }, [movies, selectedCategory]);

  // Efeito para buscar filmes sempre que a categoria mudar
  useEffect(() => {
    fetchMovies(); // Atualiza os filmes com base na categoria escolhida
  }, [selectedCategory]);

  return (
    <div className="home-container">
      <h1>Catálogo de Filmes</h1>

      {/* Botões de categoria */}
      <div className="category-buttons">
        {genres.map((genre) => (
          <button
            key={genre.id}
            className={`category-btn ${selectedCategory === genre.name ? 'selected' : ''}`}
            onClick={() => handleCategoryClick(genre.name)}
          >
            {genre.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Carregando filmes...</div>
      ) : (
        filteredMovies.map((section, index) => (
          <div key={index} className="movie-section">
            <h2>{section.genre}</h2>
            <div className="movie-list">
              {section.movies.map((movie: any) => (
                <MovieCard
                  key={movie.id}
                  title={movie.title}
                  imageUrl={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  movieId={movie.id}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Home;
