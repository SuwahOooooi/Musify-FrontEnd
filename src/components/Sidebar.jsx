import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ConfirmModal from './ConfirmModal';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [collapsed, setCollapsed] = useState(
    localStorage.getItem('sidebarCollapsed') === 'true'
  );

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sidebarCollapsed', collapsed);
  }, [collapsed]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const confirmLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <>
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-top">
          <button
            className="sidebar-brand"
            onClick={() => setCollapsed(prev => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <span className="sidebar-logo">🎧</span>
            <h2 className="sidebar-title">Musify</h2>
          </button>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-link">
            <span>🏠</span>
            <span>Dashboard</span>
          </Link>

          <Link to="/search" className="nav-link">
            <span>🔍</span>
            <span>Search</span>
          </Link>

          <Link to="/history" className="nav-link">
            <span>🕘</span>
            <span>History</span>
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <button
            className="logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>

          <button className="theme-toggle-btn" onClick={toggleTheme}>
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      </aside>

      <ConfirmModal
        open={showLogoutConfirm}
        title="Log out"
        message="Are you sure you want to log out?"
        onCancel={() => setShowLogoutConfirm(false)}
        onConfirm={confirmLogout}
      />
    </>
  );
};

export default Sidebar;