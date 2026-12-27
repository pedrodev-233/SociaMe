import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import './EditProfile.css';

const DEFAULT_PROFILE = {
  name: '',
  owner: '',
  description: '',
  skill: 'tec',
  country: 'br',
};

const SKILLS = [
  ['tec', 'Desenvolvedor de Software'],
  ['music', 'Musico'],
  ['cine', 'Cinema'],
  ['adm', 'Administração'],
  ['--', 'Outro'],
];

const COUNTRIES = [
  ['br', 'Brasil'],
  ['pt', 'Portugal'],
  ['es', 'Espanha'],
  ['eu', 'EUA'],
  ['in', 'Inglaterra'],
  ['al', 'Alemanha'],
];

function EditProfile() {
  const navigate = useNavigate();
  const [form, setForm] = useState(DEFAULT_PROFILE);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    api('/EditProfile/')
      .then((data) => {
        if (active) {
          setForm({
            ...DEFAULT_PROFILE,
            ...data,
            name: data.name || data.Name || '',
          });
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateField = (event) => {
    setSaved(false);
    setError('');
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaved(false);
    setError('');
    setLoading(true);

    try {
      const data = await api('/EditProfile/', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          skill: form.skill,
          country: form.country,
        }),
      });

      setForm((current) => ({
        ...current,
        name: data.name || data.Name || current.name,
        description: data.description,
        skill: data.skill,
        country: data.country,
        owner: data.owner,
      }));
      setSaved(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-profile-page">
      <header className="edit-profile-header">
        <Link className="edit-profile-brand" to="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>SociaMe</span>
        </Link>
        <Link className="edit-profile-back" to="/profile">← Voltar ao perfil</Link>
      </header>

      <main className="edit-profile-main">
        <section className="edit-profile-intro">
          <span className="edit-profile-kicker">Configurações do perfil</span>
          <h1>Edite sua bio.</h1>
          <p>Atualize as informações públicas do seu perfil na comunidade.</p>
        </section>

        <section className="edit-profile-card" aria-labelledby="edit-profile-title">
          <h2 id="edit-profile-title">Informações do perfil</h2>

          <form onSubmit={submit}>
            <label htmlFor="owner">Usuário (owner)</label>
            <input id="owner" name="owner" value={form.owner} readOnly />

            <label htmlFor="name">Nome real (name)</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={updateField}
              maxLength={200}
              autoComplete="name"
              required
            />

            <label htmlFor="description">Bio (description)</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={updateField}
              maxLength={500}
              rows={6}
              required
            />
            <small>{form.description.length}/500 caracteres</small>

            <label htmlFor="skill">Área de interesse (skill)</label>
            <select id="skill" name="skill" value={form.skill} onChange={updateField}>
              {SKILLS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>

            <label htmlFor="country">País (country)</label>
            <select id="country" name="country" value={form.country} onChange={updateField}>
              {COUNTRIES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>

            {error && <div className="edit-profile-status error" role="alert">{error}</div>}
            {saved && <div className="edit-profile-status" role="status">Perfil atualizado com sucesso!</div>}

            <div className="edit-profile-actions">
              <button type="button" className="secondary" onClick={() => navigate('/profile')}>Cancelar</button>
              <button type="submit" className="primary" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar alterações'} <span>→</span>
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditProfile;
