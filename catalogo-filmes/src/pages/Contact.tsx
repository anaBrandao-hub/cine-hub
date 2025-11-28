// src/pages/Contact.tsx
import React, { useState, useRef, useEffect } from 'react';
import './Contact.css'; // Importando o CSS

const Contact: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<string>(''); // Para exibir mensagens de sucesso/erro
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false); // Controle de envio

  const nameInputRef = useRef<HTMLInputElement>(null); // Ref para o campo de nome

  // Focar automaticamente no campo de nome quando a página for carregada
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []); // Apenas na primeira renderização

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validação do formulário
    if (!name || !email || !message) {
      setStatus('Por favor, preencha todos os campos!');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setStatus('Por favor, insira um e-mail válido!');
      return;
    }

    setIsSubmitting(true);
    setStatus('Enviando...');

    // Simulando o envio do formulário (aqui você pode integrar com uma API)
    setTimeout(() => {
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      setStatus('Mensagem enviada com sucesso!');
    }, 2000);
  };

  return (
    <div className="contact-container">
      <h1>Fale Conosco</h1>

      {status && <p className="status-message">{status}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nome</label>
          <input
            type="text"
            id="name"
            ref={nameInputRef} // Atribuindo o ref para focar no campo de nome
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu e-mail"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Mensagem</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Sua mensagem"
            required
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </div>
  );
};

export default Contact;
