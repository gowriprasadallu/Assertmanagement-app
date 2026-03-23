import { HiOutlinePencil, HiOutlineTrash, HiOutlinePlus } from 'react-icons/hi';
import { users } from '../data/mockData';

export default function UserManagement() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>User Management</h1>
        <p className="page-subtitle">Manage user accounts, roles, and permissions</p>
      </div>

      <div className="card">
        <div className="card-header-row">
          <h2 className="card-title">All Users</h2>
          <button className="btn btn-primary">
            <HiOutlinePlus /> Add User
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar small">{user.avatar}</div>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span>
                  </td>
                  <td>
                    <span className={`status-dot ${user.status.toLowerCase()}`}>{user.status}</span>
                  </td>
                  <td className="muted">{user.lastLogin}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="icon-btn edit" title="Edit">
                        <HiOutlinePencil />
                      </button>
                      <button className="icon-btn delete" title="Delete">
                        <HiOutlineTrash />
                      </button>
                    </div>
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
