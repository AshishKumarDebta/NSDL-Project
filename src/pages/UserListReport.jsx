import React, { useState, useEffect } from 'react';
import { Search, Download, Filter } from 'lucide-react';
import { fetchUsers } from '../api';

const STATUS_COLORS = {
  Active: { bg: '#F0FDF4', color: '#16A34A' },
  Pending: { bg: '#FFFBEB', color: '#D97706' },
  Inactive: { bg: '#F9FAFB', color: '#6B7280' },
};

const UserListReport = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  useEffect(() => {
    fetchUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const roles = ['All', ...new Set(users.map((u) => u.role))];

  const filtered = users.filter((u) => {
    const matchRole = roleFilter === 'All' || u.role === roleFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      u.firstName.toLowerCase().includes(q) ||
      u.lastName.toLowerCase().includes(q) ||
      u.userName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q);
    return matchRole && matchSearch;
  });

  return (
    <div>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        User Management &rsaquo; <span className="active">User List Report</span>
      </div>

      <div className="page-title">User List Report</div>

      {/* Controls */}
      <div className="table-controls">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          {/* Role tabs */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: '600',
                  border: roleFilter === role ? '1.5px solid #D32F2F' : '1.5px solid #E5E7EB',
                  background: roleFilter === role ? '#FFF0ED' : 'white',
                  color: roleFilter === role ? '#D32F2F' : '#6B7280',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {role}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* Search */}
            <div className="search-box">
              <Search />
              <input
                type="text"
                placeholder="Search by name, username, email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Export button */}
            <button
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '11px 18px', borderRadius: '6px',
                background: '#D32F2F', color: 'white',
                fontWeight: '600', fontSize: '13px',
                border: 'none', cursor: 'pointer',
              }}
            >
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Username</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Role</th>
              <th>Date Created</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '48px', color: '#9CA3AF' }}>
                  Loading users…
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '48px', color: '#9CA3AF' }}>
                  No users found.
                </td>
              </tr>
            ) : (
              filtered.map((user, idx) => {
                const badge = STATUS_COLORS[user.status] || STATUS_COLORS.Inactive;
                return (
                  <tr key={user.id}>
                    <td style={{ color: '#9CA3AF', fontWeight: 500 }}>{idx + 1}</td>
                    <td style={{ fontWeight: 600 }}>{user.firstName} {user.lastName}</td>
                    <td>{user.userName}</td>
                    <td>{user.mobile}</td>
                    <td>{user.email}</td>
                    <td>
                      <span style={{
                        padding: '4px 10px', borderRadius: '4px', fontSize: '12px',
                        fontWeight: 600, background: '#F3F4F6', color: '#374151',
                      }}>{user.role}</span>
                    </td>
                    <td>{user.dateCreated}</td>
                    <td>
                      <span style={{
                        padding: '4px 12px', borderRadius: '4px', fontSize: '12px',
                        fontWeight: 600, background: badge.bg, color: badge.color,
                      }}>{user.status}</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* Footer */}
        {!loading && (
          <div className="pagination-container">
            <span style={{ fontSize: '13px', color: '#6B7280' }}>
              Showing <strong>{filtered.length}</strong> of <strong>{users.length}</strong> users
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserListReport;
