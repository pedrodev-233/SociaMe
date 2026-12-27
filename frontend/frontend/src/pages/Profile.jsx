import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import './Profile.css';

const SKILLS = {
  tec: 'Desenvolvedor de Software',
  music: 'Musico',
  cine: 'Cinema',
  adm: 'Administração',
  '--': 'Outro',
};

const SKILL_NUMERIC_VALUES = {
  1: 'Desenvolvedor de Software',
  2: 'Musico',
  3: 'Cinema',
  4: 'Administração',
  5: 'Outro',
};

const COUNTRIES = {
  br: 'Brasil',
  pt: 'Portugal',
  es: 'Espanha',
  eu: 'EUA',
  in: 'Inglaterra',
  al: 'Alemanha',
};

function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api('/Profile/')
      .then((data) => {
        if (active) setProfile(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!profile) {
    return <p>Carregando perfil...</p>;
  }

  const realName = profile.name || profile.Name || profile.full_name || profile.owner;
  const skillValue = String(profile.skill ?? '');
  const skillLabel = SKILLS[skillValue] || SKILL_NUMERIC_VALUES[skillValue] || skillValue || 'Habilidade não informada';

  return (
    <div className="profile-page">
      <header className="profile-header">
        <Link className="profile-brand" to="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>SociaMe</span>
        </Link>
        <Link className="profile-back" to="/">← Voltar ao início</Link>
      </header>

      <main className="profile-main">
        <section className="profile-card" aria-labelledby="profile-title">
          <div className="profile-avatar" aria-hidden="true">
            {realName ? String(realName).charAt(0).toUpperCase() : 'N'}
          </div>
          <div className="profile-heading">
            <span className="profile-kicker">Perfil da pessoa</span>
            <h1 id="profile-title">{realName}</h1>
            <div className="profile-tags">
              <span>{skillLabel}</span>
              <span>{COUNTRIES[profile.country] || profile.country}</span>
            </div>
          </div>

          <div className="profile-bio">
            <div className="profile-bio-heading">
              <h2>Bio</h2>
              <Link className="edit-profile-link" to="/profile/edit">Editar bio <span>→</span></Link>
            </div>
            <p>{profile.description || 'Nenhuma bio cadastrada.'}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Profile;
