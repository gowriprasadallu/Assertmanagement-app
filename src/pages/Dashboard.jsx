import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { HiOutlineCube, HiOutlineTruck, HiOutlineCheckCircle, HiOutlineClock } from 'react-icons/hi';
import { products, orders, vendors, monthlyShipments } from '../data/mockData';

export default function Dashboard() {
  const stats = [
    { label: 'Total Assets', value: products.reduce((a, p) => a + p.stock, 0), icon: HiOutlineCube, color: '#06b6d4' },
    { label: 'In Transit', value: orders.filter((o) => o.status === 'In Transit').length, icon: HiOutlineTruck, color: '#f59e0b' },
    { label: 'Delivered', value: orders.filter((o) => o.status === 'Delivered').length, icon: HiOutlineCheckCircle, color: '#10b981' },
    { label: 'Pending', value: orders.filter((o) => o.status === 'Pending').length, icon: HiOutlineClock, color: '#ef4444' },
  ];

  return (
    <div className="page dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="page-subtitle">Overview of your asset management operations</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="stat-card" key={stat.label} style={{ '--accent': stat.color }}>
              <div className="stat-icon-wrap">
                <Icon />
              </div>
              <div className="stat-info">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="card chart-card">
          <h2 className="card-title">Monthly Shipments</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyShipments} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9' }}
                  cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                />
                <Legend />
                <Bar dataKey="shipped" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Shipped" />
                <Bar dataKey="received" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Received" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card vendors-card">
          <h2 className="card-title">Top Vendors</h2>
          <div className="vendor-list">
            {vendors.map((v) => (
              <div className="vendor-item" key={v.id}>
                <div className="vendor-avatar">{v.company.charAt(0)}</div>
                <div className="vendor-info">
                  <span className="vendor-name">{v.company}</span>
                  <span className="vendor-contact">{v.contactPerson}</span>
                </div>
                <div className="vendor-rating">
                  <span className="rating-star">★</span> {v.rating}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Recent Orders</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Vendor</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const product = products.find((p) => p.id === order.productId);
                const vendor = vendors.find((v) => v.id === order.vendorId);
                return (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>{product?.name}</td>
                    <td>{vendor?.company}</td>
                    <td>{order.quantity}</td>
                    <td className="amount">₹{order.totalAmount.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${order.status.toLowerCase().replace(/\s/g, '-')}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <Link to={`/product/${order.productId}`} className="action-link">
                        Track →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
