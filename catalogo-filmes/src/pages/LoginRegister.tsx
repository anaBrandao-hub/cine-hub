import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginRegister.css';

const LoginRegister: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true); // Controla o modo de Login/Registro
  const [errorMessage, setErrorMessage] = useState(''); // Estado para mensagem de erro
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      // Lógica de Login
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        if (userData.email === email && userData.password === password) {
          navigate('/dashboard');
        } else {
          setErrorMessage('Credenciais inválidas');
        }
      } else {
        setErrorMessage('Usuário não encontrado');
      }
    } else {
      // Lógica de Registro (simples)
      const newUser = { email, password };
      localStorage.setItem('user', JSON.stringify(newUser)); // Salva o usuário no localStorage
      alert('Conta registrada com sucesso!');
      setIsLogin(true); // Volta para o modo de Login após registro
    }
  };

  return (
    <div className="login-register-container">
      <h1 className="form-title">{isLogin ? 'Login' : 'Cadastro'}</h1>
      <form onSubmit={handleSubmit} className="login-register-form">
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="form-input"
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="form-input"
        />
        <button type="submit" className="submit-btn">
          {isLogin ? 'Entrar' : 'Cadastrar'}
        </button>
        {errorMessage && <p className="error-message">{errorMessage}</p>} {/* Exibe a mensagem de erro */}
      </form>
      <div className="toggle-link">
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Ainda não tem uma conta? Registre-se' : 'Já tem uma conta? Faça login'}
        </span>
      </div>
    </div>
  );
};

export default LoginRegister;
