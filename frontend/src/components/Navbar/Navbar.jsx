import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const Navbar = ({ onMenuToggle }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <button className="navbar-menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
      <div className="navbar-brand">
        <span>🛡️</span>
        <span className="navbar-brand-text">SafeHer</span>
      </div>
      <div className="navbar-actions">
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme" title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
