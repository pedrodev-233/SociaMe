import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
  const [profile, setProfile] = useState(() => getCachedData('/Profile/') || null);
  const [error, setError] = useState('');
  const [posts, setPosts] = useState(() => getCachedData('/Posts/') || []);
  const [postContent, setPostContent] = useState('');
  const [postPhotos, setPostPhotos] = useState([]);
  const [postError, setPostError] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [commentDrafts, setCommentDrafts] = useState({});

  useEffect(() => {
    let active = true;

    Promise.all([api('/Profile/'), api('/Posts/')])
      .then(([profileData, postsData]) => {
        if (active) {
          setProfile(profileData);
          setPosts(postsData);
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });

    return () => {
      active = false;
    };
  }, []);

  async function publishPost(event) {
    event.preventDefault();
    setPostError('');
    setIsPublishing(true);

    const formData = new FormData();
    formData.append('content', postContent);
    postPhotos.forEach((photo) => formData.append('photos', photo));

    try {
      const post = await api('/Posts/', { method: 'POST', body: formData });
      setPosts((currentPosts) => [post, ...currentPosts]);
      setPostContent('');
      setPostPhotos([]);
      event.target.elements.photos?.value && (event.target.elements.photos.value = '');
    } catch (requestError) {
      setPostError(requestError.message);
    } finally {
      setIsPublishing(false);
    }
  }

  async function toggleLike(postId) {
    try {
      const result = await api(`/Posts/${postId}/like/`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
      setPosts((currentPosts) => currentPosts.map((post) =>
        post.id === postId
          ? { ...post, likes_count: result.likes_count, liked_by_me: result.liked_by_me }
          : post
      ));
    } catch (requestError) {
      setPostError(requestError.message);
    }
  }

  async function addComment(event, postId) {
    event.preventDefault();
    const content = (commentDrafts[postId] || '').trim();
    if (!content) return;

    try {
      const comment = await api(`/Posts/${postId}/comments/`, {
        method: 'POST',
        body: JSON.stringify({ content }),
      });
      setPosts((currentPosts) => currentPosts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), comment] }
          : post
      ));
      setCommentDrafts((drafts) => ({ ...drafts, [postId]: '' }));
    } catch (requestError) {
      setPostError(requestError.message);
    }
  }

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
      <AppHeader />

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
              <span>{profile.followers_count || 0} seguidor(es)</span>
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

        <section className="photos-area" aria-labelledby="photos-title">
          <div className="photos-heading">
            <div>
              <span className="profile-kicker">Minha área</span>
              <h2 id="photos-title">Fotos e posts</h2>
            </div>
            <span className="private-label">Visível somente para você</span>
          </div>

          <form className="post-composer" onSubmit={publishPost}>
            <textarea
              value={postContent}
              onChange={(event) => setPostContent(event.target.value)}
              placeholder="Escreva um novo post..."
              maxLength={2000}
            />
            <div className="post-composer-actions">
              <label className="photo-upload">
                Adicionar fotos
                <input
                  name="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(event) => setPostPhotos(Array.from(event.target.files || []).slice(0, 10))}
                />
              </label>
              <span className="selected-files">
                {postPhotos.length ? `${postPhotos.length} arquivo(s) selecionado(s)` : ''}
              </span>
              <button type="submit" disabled={isPublishing}>
                {isPublishing ? 'Publicando...' : 'Publicar'}
              </button>
            </div>
            {postError && <p className="post-error" role="alert">{postError}</p>}
          </form>

          <div className="posts-grid">
            {posts.map((post) => (
              <article className="post-card" key={post.id}>
                {post.content && <p className="post-content">{post.content}</p>}
                {post.photos?.length > 0 && (
                  <div className={`post-photos post-photos-${Math.min(post.photos.length, 3)}`}>
                    {post.photos.map((photo) => (
                      <img src={resolveMediaUrl(photo)} alt="Foto publicada" key={photo} />
                    ))}
                  </div>
                )}
                <time>{new Date(post.created_at).toLocaleString('pt-BR')}</time>
                <div className="post-actions">
                  <button
                    type="button"
                    className={post.liked_by_me ? 'post-action liked' : 'post-action'}
                    onClick={() => toggleLike(post.id)}
                  >
                    {post.liked_by_me ? 'Curtido' : 'Curtir'} · {post.likes_count || 0}
                  </button>
                  <span>{post.comments?.length || 0} comentário(s)</span>
                </div>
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
                <form className="comment-form" onSubmit={(event) => addComment(event, post.id)}>
                  <input
                    value={commentDrafts[post.id] || ''}
                    onChange={(event) => setCommentDrafts((drafts) => ({
                      ...drafts,
                      [post.id]: event.target.value,
                    }))}
                    placeholder="Escreva um comentário..."
                    maxLength={1000}
                  />
                  <button type="submit">Enviar</button>
                </form>
              </article>
            ))}
            {!posts.length && (
              <p className="posts-empty">Você ainda não criou posts.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Profile;
