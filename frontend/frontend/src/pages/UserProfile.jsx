import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
<<<<<<< HEAD
import { api, getCachedData } from '../api';
=======
import { api, resolveMediaUrl } from '../api';
>>>>>>> main
import AppHeader from '../components/AppHeader';
import './Profile.css';

const SKILLS = {
  tec: 'Desenvolvedor de Software',
  music: 'Musico',
  cine: 'Cinema',
  adm: 'Administração',
  '--': 'Outro',
};

const COUNTRIES = {
  br: 'Brasil',
  pt: 'Portugal',
  es: 'Espanha',
  eu: 'EUA',
  in: 'Inglaterra',
  al: 'Alemanha',
};

function UserProfile() {
  const { username } = useParams();
  const cacheKey = `/Users/${encodeURIComponent(username)}/profile/`;
  const [profile, setProfile] = useState(() => getCachedData(cacheKey) || null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api(cacheKey)
      .then((data) => active && setProfile(data))
      .catch((requestError) => active && setError(requestError.message));
    return () => {
      active = false;
    };
  }, [cacheKey]);

  async function toggleFollow() {
    try {
      const result = await api(`/Users/${encodeURIComponent(username)}/follow/`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
      setProfile((current) => ({
        ...current,
        is_following: result.is_following,
        followers_count: result.followers_count,
      }));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (error) return <p role="alert">{error}</p>;
  if (!profile) return <p>Carregando perfil...</p>;

  const realName = profile.name || profile.owner;
  const skillLabel = SKILLS[profile.skill] || profile.skill || 'Habilidade não informada';

  return (
    <div className="profile-page">
      <AppHeader />
      <main className="profile-main">
        <section className="profile-card">
          <div className="profile-avatar">{realName.charAt(0).toUpperCase()}</div>
          <div className="profile-heading">
            <span className="profile-kicker">Perfil da pessoa</span>
            <h1>{realName}</h1>
            <div className="profile-tags">
              <span>{skillLabel}</span>
              <span>{COUNTRIES[profile.country] || profile.country}</span>
              <span>{profile.followers_count || 0} seguidor(es)</span>
            </div>
            {!profile.is_me && (
              <button
                type="button"
                className={profile.is_following ? 'follow-button following' : 'follow-button'}
                onClick={toggleFollow}
              >
                {profile.is_following ? 'Seguindo' : 'Seguir'}
              </button>
            )}
          </div>
          <div className="profile-bio">
            <h2>Bio</h2>
            <p>{profile.description || 'Nenhuma bio cadastrada.'}</p>
          </div>
        </section>

        <section className="photos-area">
          <div className="photos-heading">
            <div>
              <span className="profile-kicker">Publicações</span>
              <h2>Posts de {realName}</h2>
            </div>
          </div>
          <div className="posts-grid">
            {profile.posts?.map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-content">
                  <Link className="user-link" to={`/usuarios/${encodeURIComponent(post.owner)}`}>
                    {post.owner}
                  </Link>
                </div>
                {post.content && <p className="post-content">{post.content}</p>}
                {post.photos?.length > 0 && (
                  <div className="post-photos">
                    {post.photos.map((photo) => (
                      <img src={resolveMediaUrl(photo)} alt="Foto publicada" key={photo} />
                    ))}
                  </div>
                )}
                <time>{new Date(post.created_at).toLocaleString('pt-BR')}</time>
                <div className="post-comments">
                  {post.comments?.map((comment) => (
                    <p key={comment.id}>
                      <Link className="user-link" to={`/usuarios/${encodeURIComponent(comment.owner)}`}>
                        {comment.owner}
                      </Link>{' '}
                      {comment.content}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserProfile;
