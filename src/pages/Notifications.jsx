import { HiOutlineBell, HiOutlineTruck, HiOutlineExclamation, HiOutlineCube, HiOutlineCog, HiOutlineQrcode } from 'react-icons/hi';
import { notifications } from '../data/mockData';

const typeIcons = {
  delivery: HiOutlineTruck,
  scan: HiOutlineQrcode,
  alert: HiOutlineExclamation,
  order: HiOutlineCube,
  system: HiOutlineCog,
};

const priorityColors = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#64748b',
};

export default function Notifications() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Notifications</h1>
        <p className="page-subtitle">Stay updated with delivery alerts, gate scans, and system events</p>
      </div>

      <div className="notification-list">
        {notifications.map((n) => {
          const Icon = typeIcons[n.type] || HiOutlineBell;
          return (
            <div key={n.id} className={`notification-item ${n.read ? '' : 'unread'}`}>
              <div className="notification-icon" style={{ '--priority-color': priorityColors[n.priority] }}>
                <Icon />
              </div>
              <div className="notification-content">
                <div className="notification-header">
                  <span className="notification-title">{n.title}</span>
                  <span className="notification-time">{n.time}</span>
                </div>
                <p className="notification-message">{n.message}</p>
                <div className="notification-badges">
                  <span className={`priority-badge ${n.priority}`}>{n.priority}</span>
                  <span className="type-badge">{n.type}</span>
                </div>
              </div>
              {!n.read && <div className="unread-dot" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
