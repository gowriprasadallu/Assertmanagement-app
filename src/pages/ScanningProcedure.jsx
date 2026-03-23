import { HiOutlineQrcode, HiOutlineCheckCircle } from 'react-icons/hi';
import { scanHistory } from '../data/mockData';

const steps = [
  { step: 1, title: 'Asset Identification', description: 'Scan the asset barcode/QR code using a handheld scanner or mobile device.' },
  { step: 2, title: 'Gate Assignment', description: 'System auto-assigns the scanned asset to the corresponding gate (entry/exit).' },
  { step: 3, title: 'Verification', description: 'Cross-check against the manifest — quantity, weight, and product ID validation.' },
  { step: 4, title: 'Warehouse Logging', description: 'Record is timestamped and logged into the warehouse management system.' },
  { step: 5, title: 'Dispatch Authorization', description: 'For outbound scans, dispatch is authorized and a tracking event is created.' },
];

export default function ScanningProcedure() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Scanning & Procedure</h1>
        <p className="page-subtitle">Standard scanning workflow and recent scan activity</p>
      </div>

      <div className="card">
        <h2 className="card-title">Scanning Workflow</h2>
        <div className="workflow-steps">
          {steps.map((s, i) => (
            <div className="workflow-step" key={s.step}>
              <div className="step-number">{s.step}</div>
              <div className="step-content">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
              {i < steps.length - 1 && <div className="step-connector" />}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Recent Scan History</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Asset ID</th>
                <th>Asset Name</th>
                <th>Gate</th>
                <th>Warehouse</th>
                <th>Type</th>
                <th>Operator</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {scanHistory.map((scan) => (
                <tr key={scan.id}>
                  <td className="order-id">{scan.assetId}</td>
                  <td>{scan.assetName}</td>
                  <td>{scan.gate}</td>
                  <td>{scan.warehouse}</td>
                  <td>
                    <span className={`scan-type ${scan.type.toLowerCase()}`}>{scan.type}</span>
                  </td>
                  <td>{scan.operator}</td>
                  <td className="muted">{scan.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
