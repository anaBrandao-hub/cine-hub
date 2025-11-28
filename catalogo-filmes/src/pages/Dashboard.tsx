// src/pages/Dashboard.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [lastMovie, setLastMovie] = useState<string | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<any[]>([]); // Lista de filmes favoritos
  const navigate = useNavigate();

  const apiKey = 'b10a4fecbe873bd0e9e9ed5a22232ae7'; // Sua chave da API
  const baseURL = 'https://api.themoviedb.org/3';

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedFavorites = localStorage.getItem('favorites');
    const storedProfileImage = localStorage.getItem('profileImage');
    const storedMode = localStorage.getItem('isDarkMode');

    if (!storedUser) {
      navigate('/login'); // Redireciona para login se não houver usuário
    } else {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setLastMovie(userData.lastMovie); // Exibe o último filme assistido
    }

    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites)); // Carrega os filmes favoritos
    }

    if (storedProfileImage) {
      setProfileImage(storedProfileImage);
    }

    if (storedMode) {
      setIsDarkMode(JSON.parse(storedMode)); // Verifica se está no modo escuro
    }

    // Altera o tema da página
    document.body.classList.toggle('dark-mode', isDarkMode);
  }, [navigate, isDarkMode]);

  // Função para buscar detalhes dos filmes favoritos usando a API do TMDB
  const fetchFavoriteMovies = async () => {
    try {
      const moviePromises = favorites.map(async (movieId) => {
        const movieResponse = await axios.get(`${baseURL}/movie/${movieId}`, {
          params: {
            api_key: apiKey,
            language: 'pt-BR',
          },
        });
        return movieResponse.data; // Retorna os dados do filme
      });

      const movies = await Promise.all(moviePromises);
      setFavorites(movies); // Atualiza o estado com os filmes
    } catch (error) {
      console.error('Erro ao buscar filmes favoritos:', error);
    }
  };

  // Executa a busca dos filmes favoritos quando o estado favorites mudar
  useEffect(() => {
    if (favorites.length > 0) {
      fetchFavoriteMovies();
    }
  }, [favorites]);

  const handleLogout = () => {
    localStorage.removeItem('user'); // Remove as informações do usuário
    navigate('/login'); // Redireciona para a página de login
  };

  const handleDeleteAccount = () => {
    localStorage.removeItem('user'); // Exclui a conta
    navigate('/'); // Redireciona para a página inicial
  };

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setProfileImage(imageUrl);
        localStorage.setItem('profileImage', imageUrl); // Salva a imagem no localStorage
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfileImage = () => {
    setProfileImage(null); // Remove a imagem
    localStorage.removeItem('profileImage'); // Remove a imagem do localStorage
  };

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('isDarkMode', JSON.stringify(newMode)); // Salva a preferência de tema
    document.body.classList.toggle('dark-mode', newMode);
  };

  return (
    <div className="dashboard-container">
      <h1>Bem-vindo, {user?.email || 'usuário'}!</h1>

      <div className="user-info">
        <div className="profile-section">
          <img
            src={profileImage || 'default-profile-image.jpg'}
            alt="Foto de Perfil"
            className="profile-image"
          />
          <input
            type="file"
            onChange={handleProfileImageChange}
            accept="image/*"
            className="profile-upload"
          />
          {profileImage && (
            <button onClick={removeProfileImage} className="remove-profile-btn">
              Remover Foto
            </button>
          )}
        </div>
        <p>Email: {user?.email}</p>
        <p>Telefone: {user?.phone}</p>
        {lastMovie ? (
          <p>Último filme assistido: {lastMovie}</p>
        ) : (
          <p>Você ainda não assistiu nenhum filme.</p>
        )}
      </div>

      <div className="dashboard-actions">
        <button onClick={handleLogout} className="logout-btn">Sair</button>
        <button onClick={handleDeleteAccount} className="delete-account-btn">Excluir Conta</button>
        <button onClick={toggleTheme} className="theme-toggle-btn">
          {isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
        </button>
      </div>

      <div className="favorites-section">
        <h2>Meus Filmes Favoritos</h2>
        <div className="favorites-list">
          {favorites.length > 0 ? (
            favorites.map((movie: any) => (
              <div key={movie.id} className="favorite-movie">
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                  className="favorite-movie-poster"
                />
                <p>{movie.title}</p>
              </div>
            ))
          ) : (
            <p>Você ainda não adicionou filmes aos favoritos.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
