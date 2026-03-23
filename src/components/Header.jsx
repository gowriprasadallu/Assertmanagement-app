import { HiOutlineBell, HiOutlineSearch, HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { notifications } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const unreadCount = notifications.filter((n) => !n.read).length;
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">AM</div>
          <div className="logo-text">
            <span className="logo-title">Asset Manager</span>
            <span className="logo-subtitle">Industrial Tracking System</span>
          </div>
        </div>
      </div>
      <div className="header-center">
        <div className="search-bar">
          <HiOutlineSearch className="search-icon" />
          <input type="text" placeholder="Search assets, orders, vendors..." />
        </div>
      </div>
      <div className="header-right">
        <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <HiOutlineMoon /> : <HiOutlineSun />}
        </button>
        <Link to="/notifications" className="header-notification">
          <HiOutlineBell />
          {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
        </Link>
        <div className="header-user">
          <div className="user-avatar">VP</div>
          <div className="user-info">
            <span className="user-name">Vikram Patel</span>
            <span className="user-role">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
