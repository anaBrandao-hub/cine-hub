
Projeto CineHub - Catálogo de Filmes: React + TypeScript 

Este projeto é uma aplicação web simples de catálogo de filmes, onde os usuários podem visualizar filmes, adicionar aos favoritos, e personalizar seu perfil. A aplicação foi desenvolvida com React e TypeScript e utiliza a API do TMDb (The Movie Database) para fornecer as informações dos filmes. 

**Instruções e Requisitos de Instalação:**
-Node.js (recomendado versão LTS) 

-npm 

Você pode verificar se o Node.js e o npm estão instalados corretamente executando os seguintes comandos: 

node -v 
npm -v 

Se não tiver o Node.js instalado, você pode baixá-lo em: https://nodejs.org/. 

Instalação 

1. Clonar o repositório 

Clone o repositório para o seu ambiente local: 

git clone https://github.com/seu-usuario/catalogo-filmes.git 

2. Instalar as dependências 

Navegue até o diretório do projeto e instale as dependências necessárias com o npm: 

cd catalogo-filmes 
npm install 

3. Configuração da API do TMDb 

Para utilizar a API do TMDb, você precisa de uma chave de API. Siga as instruções abaixo: 

Crie uma conta no TMDb. 

Vá para a seção API da sua conta no TMDb (https://www.themoviedb.org/settings/api). 

Gere uma nova chave de API. 

No projeto, substitua a variável apiKey pelo valor da chave gerada no arquivo Home.tsx e Dashboard.tsx: 

const apiKey = 'SUA_CHAVE_DE_API'; 
 

4. Iniciar o servidor de desenvolvimento 

Depois de configurar tudo, você pode iniciar o servidor de desenvolvimento com o seguinte comando: 

npm start 
 

Isso vai iniciar o servidor localmente em http://localhost:3000. Abra esse URL em seu navegador para visualizar a aplicação. 

5. Executar os testes 

Para rodar os testes automatizados, utilize o seguinte comando: 

npm test 

6. Gerar a versão de produção 

Se você quiser gerar a versão de produção da aplicação, use o comando: 

npm run build 

Isso criará uma pasta build com todos os arquivos otimizados prontos para serem deployados. 

Estrutura do Projeto 

**A estrutura do projeto é organizada da seguinte maneira:** 

/src 
 /components      # Componentes reutilizáveis (por exemplo, MovieCard, Navbar, Footer) 
 /pages           # Páginas principais do projeto (Home, Dashboard, Contact, etc.) 
 /styles          # Arquivos de estilo (CSS) 
 App.tsx          # Componente principal do aplicativo 
 index.tsx        # Arquivo de entrada para o React 
 /assets           # Imagens e outros recursos estáticos 
 

**Funcionalidades** 

Visualização de Filmes: Exibição de filmes de diferentes categorias (Ação, Comédia, Drama, etc.). 

Favoritos: O usuário pode adicionar filmes aos favoritos e visualizá-los em uma lista. 

Realizar Cadastro, Login, Excluir Conta. (tudo feito em LocalStorage, a implementação com Banco de Dados será realizada em atualizações futuras) 

Login e Perfil: O usuário pode se autenticar e visualizar seu perfil com foto e filmes favoritos. 

Formulário de Contato: Envio de mensagens para entrar em contato com a administração do site (a parte de entrar em contato ainda não foi implementada totalmente, apenas em versões de atualização futuras) 

**Tecnologias Utilizadas** 

React.js: Biblioteca para construção da interface. 

TypeScript: Para tipagem estática e maior segurança no desenvolvimento. 

Axios: Para realizar requisições HTTP à API do TMDb. 

React Router: Para navegação entre as páginas. 

React Hooks: Uso de hooks como useState, useEffect, useRef, entre outros. 

CSS: Para estilização do layout. 

**Conclusão** 

Este é um projeto simples que serve como um Catálogo de Filmes. Ele mostra como utilizar React com TypeScript para criar uma aplicação com várias funcionalidades interativas, como login, favoritos, e temas dinâmicos. 

**Time/Equipe de Desenvolvimento:**  

Raul de Alcântara Nascimento - 01709221 

Victor Gabriel de Sousa Alencar - 01701837 

Ana Flávia Araújo Brandão - 01694321 

Renata Jamile Alves Costa - 01701505 

Guilherme Libério da Luz - 01728500 

Aikellanne Nascimento de Almeida - 01715745 

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 
This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
