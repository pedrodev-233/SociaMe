import './LandingPage.css';

const features = [
  {
    icon: '♡',
    title: 'Conexões com segurança',
    text: 'Conheça pessoas em um ambiente pensado para proteger sua privacidade e incentivar interações respeitosas.',
  },
  {
    icon: '◎',
    title: 'Encontre pessoas',
    text: 'Descubra pessoas com interesses, experiências e objetivos compatíveis com os seus.',
  },
  {
    icon: '⌂',
    title: 'Participe de comunidades',
    text: 'Entre em grupos, compartilhe experiências e faça parte de conversas que importam para você.',
  },
];

const communities = [
  { name: 'Comunidade local', detail: 'Conheça pessoas da sua cidade e região', code: '01' },
  { name: 'Interesses em comum', detail: 'Converse sobre música, esporte, cultura e hobbies', code: '02' },
  { name: 'Novos amigos', detail: 'Encontre contatos e amplie seu círculo social', code: '03' },
];

function LandingPage() {
  return (
    <div className="landing">
      <header className="navbar">
        <a className="brand" href="#top" aria-label="SociaMe início">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>SociaMe</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#recursos">Recursos</a>
          <a href="#comunidades">Comunidades</a>
          <a href="#comunidade">Comunidade</a>
          <a href="/login">Entrar</a>
        </nav>
        <a className="nav-cta" href="/register">Começar agora</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-copy">
            <div className="eyebrow"><span /> Conecte-se com confiança</div>
            <h1>Conheça pessoas, encontre sua comunidade.</h1>
            <p>
              Uma rede social segura para criar novas amizades, participar de comunidades
              e construir conexões verdadeiras com pessoas que compartilham seus interesses.
            </p>
            <div className="hero-actions" id="começar">
              <a className="button primary" href="#comunidades">Explorar comunidades <span>→</span></a>
              <a className="button secondary" href="#comunidade">Conhecer a SociaMe</a>
            </div>
            <div className="social-proof">
              <div className="avatars"><b>A</b><b>M</b><b>J</b></div>
              <p><strong>+500</strong> pessoas criando conexões</p>
            </div>
          </div>

          <div className="hero-visual" aria-label="Prévia da rede social SociaMe">
            <div className="social-preview">
              <div className="social-preview-head">
                <div>
                  <span className="online-dot" />
                  <strong>Pessoas perto de você</strong>
                </div>
                <span>Ver tudo</span>
              </div>
              <div className="people-row">
                <article className="person-card">
                  <div className="person-avatar">AM</div>
                  <strong>Amanda</strong>
                  <span>3 interesses em comum</span>
                </article>
                <article className="person-card">
                  <div className="person-avatar">LM</div>
                  <strong>Lucas</strong>
                  <span>2 amigos em comum</span>
                </article>
                <article className="person-card">
                  <div className="person-avatar">JS</div>
                  <strong>Juliana</strong>
                  <span>Mesma comunidade</span>
                </article>
              </div>
              <div className="community-highlight">
                <div className="community-icon">⌂</div>
                <div>
                  <strong>Encontros locais</strong>
                  <p>12 novas pessoas participaram da comunidade hoje.</p>
                </div>
                <button type="button">Participar</button>
              </div>
            </div>
            <div className="activity-card">
              <span className="activity-icon">♥</span>
              <div>
                <strong>Nova conexão</strong>
                <p>Você e Marina têm música em comum.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="recursos">
          <div className="section-heading">
            <div>
              <span className="kicker">Tudo em um só lugar</span>
              <h2>Conecte-se do seu jeito</h2>
            </div>
            <p>Recursos para conhecer pessoas, conversar com confiança e participar de comunidades.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <a href="#comunidades">Saiba mais <span>→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="tracks" id="comunidades">
          <div className="tracks-copy">
            <span className="kicker">Encontre seu grupo</span>
            <h2>Comunidades para pessoas com interesses em comum.</h2>
            <p>Explore grupos, participe de conversas e conheça pessoas em ambientes que combinam com você.</p>
            <a className="text-link" href="#começar">Ver todas as comunidades →</a>
          </div>
          <div className="track-list">
            {communities.map((community) => (
              <article key={community.name}>
                <span className="track-code">{community.code}</span>
                <div><h3>{community.name}</h3><p>{community.detail}</p></div>
                <span className="track-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="community" id="comunidade">
          <div>
            <span className="kicker">Juntos fazemos novas amizades</span>
            <h2>Pronto para conhecer pessoas novas?</h2>
          </div>
          <a className="button light" href="/register">Criar conta gratuita <span>→</span></a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark">&lt;/&gt;</span><span>SociaMe</span></a>
        <p>© 2026 SociaMe. Conexões, comunidades e novas amizades.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
