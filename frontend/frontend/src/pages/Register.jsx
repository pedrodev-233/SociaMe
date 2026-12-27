import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('');
    setLoading(true);

    try {
      const data = await api('/register/', {
        method: 'POST',
        body: JSON.stringify(form),
      });

      setStatus('Conta criada com sucesso!');
      setForm({ name: '', username: '', email: '', password: '' });
      navigate('/login');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <header className="register-header">
        <a className="brand" href="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>SociaMe</span>
        </a>
        <a className="back-link" href="/">← Voltar ao início</a>
      </header>

      <main className="register-main">
        <section className="register-intro">
          <div className="register-glow" />
          <span className="kicker">Comece sua jornada</span>
          <h1>Conheça pessoas e encontre sua comunidade.</h1>
          <p>Crie sua conta para fazer novas conexões com mais segurança e participar de grupos com interesses em comum.</p>
          <div className="register-benefits">
            <span><b>01</b> Conexões seguras</span>
            <span><b>02</b> Novas amizades</span>
            <span><b>03</b> Comunidades ativas</span>
          </div>
        </section>

        <section className="register-card" aria-labelledby="register-title">
          <span className="form-kicker">Cadastro gratuito</span>
          <h2 id="register-title">Criar conta</h2>
          <p className="form-subtitle">Preencha seus dados para entrar na SociaMe.</p>

          <form onSubmit={submit}>
            <label htmlFor="name">Nome real</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={updateField}
              placeholder="Seu nome"
              autoComplete="name"
              required
            />

            <label htmlFor="username">Nome de usuário</label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={updateField}
              placeholder="seu_usuario"
              autoComplete="username"
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              placeholder="voce@email.com"
              autoComplete="email"
              required
            />

            <label htmlFor="password">Senha</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
              placeholder="Crie uma senha segura"
              autoComplete="new-password"
              required
            />

            {error && <div className="form-message error" role="alert">{error}</div>}
            {status && <div className="form-message success" role="status">{status}</div>}

            <button type="submit" disabled={loading}>
              {loading ? 'Criando conta...' : 'Criar minha conta'} <span>→</span>
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Register;
