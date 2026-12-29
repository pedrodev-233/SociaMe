import { Link, NavLink } from 'react-router-dom';
import './AppHeader.css';

function AppHeader() {
  return (
    <header className="app-header">
      <Link className="app-brand" to="/">
        <span className="brand-mark">&lt;/&gt;</span>
        <span>SociaMe</span>
      </Link>
      <nav className="app-nav" aria-label="Navegação principal">
        <NavLink to="/feed">Feed</NavLink>
        <NavLink to="/profile">Perfil</NavLink>
        <NavLink to="/comunidades">Comunidades</NavLink>
      </nav>
    </header>
  );
}

export default AppHeader;
