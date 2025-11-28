import React from 'react';
import './About.css';

const Sobre: React.FC = () => {
  return (
    <div className="sobre-container">
      <h1>Sobre o CineHub</h1>

      <section className="sobre-section">
        <h2>O que é o CineHub?</h2>
        <p>
          O CineHub é uma aplicação web desenvolvida para proporcionar aos usuários uma forma simples e rápida de explorar filmes. 
          A aplicação utiliza a API do TMDb (The Movie Database) para fornecer informações detalhadas sobre filmes, como sinopse, gênero, 
          elenco, e muito mais. 
        </p>
      </section>

      <section className="sobre-section">
        <h2>Funcionalidades</h2>
        <div className="funcionalidades-list">
          <div className="funcionalidade-card">
            <h3>Exibição de Filmes</h3>
            <p>Explore uma lista de filmes, com detalhes e informações completas sobre cada um deles.</p>
          </div>
          <div className="funcionalidade-card">
            <h3>Busca de Filmes</h3>
            <p>Pesquise filmes por nome, gênero ou ano de lançamento.</p>
          </div>
          <div className="funcionalidade-card">
            <h3>Favoritos</h3>
            <p>Adicione seus filmes favoritos e tenha acesso rápido a eles sempre que quiser.</p>
          </div>
          <div className="funcionalidade-card">
            <h3>Recomendações</h3>
            <p>Receba recomendações personalizadas com base nos filmes que você mais gosta.</p>
          </div>
        </div>
      </section>

      <section className="sobre-section">
        <h2>Requisitos Técnicos Utilizados:</h2>
        <ul>
          <li><strong>Frontend:</strong> React.js, TypeScript;</li>
          <li><strong>Backend:</strong> API do TMDb</li>
          <li><strong>Bibliotecas:</strong> Axios, React Router, React Bootstrap, Font Awesome</li>
          <li><strong>Estilos:</strong> CSS personalizado com Bootstrap</li>
        </ul>
      </section>

      <section className="sobre-section">
        <h2>Estrutura do Projeto</h2>
        <p>
          A aplicação está dividida em várias páginas e componentes. As principais funcionalidades são organizadas como componentes reutilizáveis. 
          O estado da aplicação é gerenciado principalmente com hooks do React, como `useState`, `useEffect`, e `useContext` `useRef` e `useMemo`. A comunicação com a API 
          do TMDb é feita utilizando a Chave API adquirida no site Oficial e incorporada ao projeto por meio da biblioteca **Axios**.
        </p>
      </section>
    </div>
  );
};

export default Sobre;
