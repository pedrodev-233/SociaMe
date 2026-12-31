import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import { api, getCachedData } from '../api';
=======
import { api, resolveMediaUrl } from '../api';
>>>>>>> main
import AppHeader from '../components/AppHeader';
import './Feed.css';

function Feed() {
  const [posts, setPosts] = useState(() => getCachedData('/Feed/') || []);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api('/Feed/')
      .then((data) => active && setPosts(data))
      .catch((requestError) => active && setError(requestError.message));
    return () => {
      active = false;
    };
  }, []);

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
      setError(requestError.message);
    }
  }

  async function toggleFollow(username) {
    try {
      const result = await api(`/Users/${encodeURIComponent(username)}/follow/`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
      setPosts((currentPosts) => currentPosts.map((post) =>
        post.owner === username
          ? { ...post, is_following: result.is_following }
          : post
      ));
    } catch (requestError) {
      setError(requestError.message);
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
      setError(requestError.message);
    }
  }

  return (
    <div className="feed-page">
      <AppHeader />

      <main className="feed-main">
        <div className="feed-title">
          <span>Comunidade</span>
          <h1>Feed Geral</h1>
          <p>Veja o que as pessoas da SociaMe estão compartilhando.</p>
        </div>

        {error && <p className="feed-error" role="alert">{error}</p>}

        <section className="feed-posts" aria-live="polite">
          {posts.map((post) => (
            <article className="feed-post" key={post.id}>
              <div className="feed-post-author">
                <div className="feed-avatar">{post.owner?.charAt(0).toUpperCase()}</div>
                <div>
                  <div className="feed-author-name">
                    <Link className="user-link" to={`/usuarios/${encodeURIComponent(post.owner)}`}>
                      {post.owner}
                    </Link>
                    {!post.is_me && (
                      <button
                        type="button"
                        className={post.is_following ? 'follow-button following' : 'follow-button'}
                        onClick={() => toggleFollow(post.owner)}
                      >
                        {post.is_following ? 'Seguindo' : 'Seguir'}
                      </button>
                    )}
                  </div>
                  <time>{new Date(post.created_at).toLocaleString('pt-BR')}</time>
                </div>
              </div>

              {post.content && <p className="feed-post-content">{post.content}</p>}
              {post.photos?.length > 0 && (
                <div className={`feed-photos feed-photos-${Math.min(post.photos.length, 3)}`}>
                  {post.photos.map((photo) => (
                    <img src={resolveMediaUrl(photo)} alt={`Foto publicada por ${post.owner}`} key={photo} />
                  ))}
                </div>
              )}

              <div className="feed-actions">
                <button
                  type="button"
                  className={post.liked_by_me ? 'feed-action liked' : 'feed-action'}
                  onClick={() => toggleLike(post.id)}
                >
                  {post.liked_by_me ? '♥ Curtido' : '♡ Curtir'} · {post.likes_count || 0}
                </button>
                <span>{post.comments?.length || 0} comentário(s)</span>
              </div>

              <div className="feed-comments">
                {post.comments?.map((comment) => (
                  <p key={comment.id}>
                    <Link className="user-link" to={`/usuarios/${encodeURIComponent(comment.owner)}`}>
                      {comment.owner}
                    </Link>{' '}
                    {comment.content}
                  </p>
                ))}
              </div>

              <form className="feed-comment-form" onSubmit={(event) => addComment(event, post.id)}>
                <input
                  value={commentDrafts[post.id] || ''}
                  onChange={(event) => setCommentDrafts((drafts) => ({
                    ...drafts,
                    [post.id]: event.target.value,
                  }))}
                  placeholder="Escreva um comentário..."
                  maxLength={1000}
                />
                <button type="submit">Comentar</button>
              </form>
            </article>
          ))}

          {!posts.length && !error && <p className="feed-empty">Nenhum post publicado ainda.</p>}
        </section>
      </main>
    </div>
  );
}

export default Feed;
