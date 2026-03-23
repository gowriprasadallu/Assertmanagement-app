import { HiOutlineDownload, HiOutlineDocumentReport } from 'react-icons/hi';
import { reports } from '../data/mockData';

const typeColors = {
  Inventory: '#06b6d4',
  Shipment: '#8b5cf6',
  Vendor: '#f59e0b',
  Assets: '#10b981',
  Scanning: '#ec4899',
};

export default function Reporting() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Reporting</h1>
        <p className="page-subtitle">Access generated reports and analytics across your operations</p>
      </div>

      <div className="report-cards-grid">
        {['Inventory', 'Shipment', 'Vendor', 'Assets'].map((type) => (
          <div className="card report-summary-card" key={type} style={{ '--report-color': typeColors[type] }}>
            <HiOutlineDocumentReport className="report-icon" />
            <h3>{type} Report</h3>
            <p className="muted">
              {type === 'Inventory' && '240 assets tracked this month'}
              {type === 'Shipment' && '88 shipments dispatched'}
              {type === 'Vendor' && '3 active vendors scored'}
              {type === 'Assets' && '95% utilization rate'}
            </p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="card-title">All Reports</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Type</th>
                <th>Period</th>
                <th>Generated On</th>
                <th>Size</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>
                    <span className="type-tag" style={{ '--tag-color': typeColors[r.type] }}>{r.type}</span>
                  </td>
                  <td>{r.period}</td>
                  <td className="muted">{r.generatedOn}</td>
                  <td>{r.size}</td>
                  <td>
                    <span className={`status-badge ${r.status.toLowerCase()}`}>{r.status}</span>
                  </td>
                  <td>
                    {r.status === 'Ready' ? (
                      <button className="btn btn-secondary btn-sm">
                        <HiOutlineDownload /> Download
                      </button>
                    ) : (
                      <span className="muted">Generating...</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
