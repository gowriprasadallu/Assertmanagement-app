import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HiOutlineViewGrid,
  HiOutlineBell,
  HiOutlineUsers,
  HiOutlineCube,
  HiOutlineQrcode,
  HiOutlineChartBar,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: HiOutlineViewGrid },
  { path: '/notifications', label: 'Notifications', icon: HiOutlineBell },
  { path: '/users', label: 'User Management', icon: HiOutlineUsers },
  { path: '/erp', label: 'ERP Integration', icon: HiOutlineCube },
  { path: '/scanning', label: 'Scanning & Procedure', icon: HiOutlineQrcode },
  { path: '/reporting', label: 'Reporting', icon: HiOutlineChartBar },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!collapsed && <span className="sidebar-title">Menu</span>}
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <HiOutlineChevronRight /> : <HiOutlineChevronLeft />}
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
              title={item.label}
            >
              <Icon className="sidebar-icon" />
              {!collapsed && <span className="sidebar-label">{item.label}</span>}
              {isActive && <div className="active-indicator" />}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-footer">
        {!collapsed && (
          <div className="sidebar-version">
            <span>v1.0.0</span>
          </div>
        )}
      </div>
    </aside>
  );
}
