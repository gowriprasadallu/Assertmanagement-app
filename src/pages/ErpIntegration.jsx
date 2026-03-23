import { HiOutlineRefresh, HiOutlineStatusOnline, HiOutlineExclamationCircle } from 'react-icons/hi';
import { erpIntegrations } from '../data/mockData';

const healthIcons = {
  Healthy: { icon: HiOutlineStatusOnline, color: '#10b981' },
  Warning: { icon: HiOutlineExclamationCircle, color: '#f59e0b' },
  Error: { icon: HiOutlineExclamationCircle, color: '#ef4444' },
};

export default function ErpIntegration() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>ERP Integration</h1>
        <p className="page-subtitle">Manage and monitor your enterprise resource planning connections</p>
      </div>

      <div className="erp-grid">
        {erpIntegrations.map((erp) => {
          const health = healthIcons[erp.health] || healthIcons.Healthy;
          const HealthIcon = health.icon;
          return (
            <div className="card erp-card" key={erp.id}>
              <div className="erp-header">
                <h3 className="erp-name">{erp.name}</h3>
                <span className={`erp-status ${erp.status.toLowerCase()}`}>{erp.status}</span>
              </div>
              <div className="erp-health" style={{ '--health-color': health.color }}>
                <HealthIcon /> <span>{erp.health}</span>
              </div>
              <div className="erp-details">
                <div className="erp-detail">
                  <span>Last Sync</span>
                  <span>{erp.lastSync}</span>
                </div>
                <div className="erp-detail">
                  <span>Records Synced</span>
                  <span className="erp-records">{erp.records}</span>
                </div>
              </div>
              <button className="btn btn-secondary btn-sm">
                <HiOutlineRefresh /> Sync Now
              </button>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h2 className="card-title">Sync Logs</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Timestamp</th>
                <th>Direction</th>
                <th>Records</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>SAP S/4HANA</td>
                <td className="muted">2024-12-08 06:00</td>
                <td>Inbound</td>
                <td>142</td>
                <td><span className="status-badge delivered">Success</span></td>
              </tr>
              <tr>
                <td>Oracle ERP Cloud</td>
                <td className="muted">2024-12-07 22:00</td>
                <td>Outbound</td>
                <td>89</td>
                <td><span className="status-badge delivered">Success</span></td>
              </tr>
              <tr>
                <td>Microsoft Dynamics 365</td>
                <td className="muted">2024-12-08 03:00</td>
                <td>Inbound</td>
                <td>56</td>
                <td><span className="status-badge in-transit">Partial</span></td>
              </tr>
              <tr>
                <td>QuickBooks Enterprise</td>
                <td className="muted">2024-11-30 12:00</td>
                <td>Outbound</td>
                <td>0</td>
                <td><span className="status-badge pending">Failed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
