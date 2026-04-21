import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, UserPlus, UserX, Settings, LogIn, LogOut } from 'lucide-react';

const ACTION_ICONS = {
  LOGIN:    { icon: LogIn,       bg: '#EFF6FF', color: '#2563EB' },
  LOGOUT:   { icon: LogOut,      bg: '#F9FAFB', color: '#6B7280' },
  APPROVE:  { icon: ShieldCheck, bg: '#F0FDF4', color: '#16A34A' },
  REJECT:   { icon: UserX,       bg: '#FEF2F2', color: '#DC2626' },
  CREATE:   { icon: UserPlus,    bg: '#F5F3FF', color: '#7C3AED' },
  UPDATE:   { icon: Settings,    bg: '#FFFBEB', color: '#D97706' },
};

const MOCK_LOGS = [
  { id: 1, action: 'APPROVE', user: 'ops_maker',          target: 'Krishna Das (SP028)',    module: 'User Request',    timestamp: '20/04/2026 14:12:05', ip: '192.168.1.10' },
  { id: 2, action: 'LOGIN',   user: 'gourab_ops_checker', target: '—',                      module: 'Auth',            timestamp: '20/04/2026 13:58:41', ip: '192.168.1.22' },
  { id: 3, action: 'REJECT',  user: 'ops_maker',          target: 'Aarav Patel (SP029)',    module: 'User Request',    timestamp: '20/04/2026 13:45:10', ip: '192.168.1.10' },
  { id: 4, action: 'CREATE',  user: 'OPSMISU',            target: 'Adeline Ballard',         module: 'User Management', timestamp: '20/04/2026 13:30:00', ip: '10.0.0.5'     },
  { id: 5, action: 'UPDATE',  user: 'gourab_ops_checker', target: 'SP028 — role changed',   module: 'User Management', timestamp: '20/04/2026 13:22:18', ip: '192.168.1.22' },
  { id: 6, action: 'LOGIN',   user: 'ops_maker',          target: '—',                      module: 'Auth',            timestamp: '20/04/2026 13:00:00', ip: '192.168.1.10' },
  { id: 7, action: 'LOGOUT',  user: 'OPSMISU',            target: '—',                      module: 'Auth',            timestamp: '20/04/2026 12:45:31', ip: '10.0.0.5'     },
  { id: 8, action: 'APPROVE', user: 'gourab_ops_checker', target: 'Adeline Ballard',         module: 'User Request',    timestamp: '20/04/2026 12:31:00', ip: '192.168.1.22' },
];

const AuditTrail = () => {
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('All');

  const actionTypes = ['All', ...Object.keys(ACTION_ICONS)];

  const filtered = MOCK_LOGS.filter((log) => {
    const matchAction = actionFilter === 'All' || log.action === actionFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      log.user.toLowerCase().includes(q) ||
      log.target.toLowerCase().includes(q) ||
      log.module.toLowerCase().includes(q);
    return matchAction && matchSearch;
  });

  return (
    <div>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span className="active">Audit Trail</span>
      </div>

      <div className="page-title">Audit Trail</div>

      {/* Controls */}
      <div className="table-controls">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          {/* Action filter pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {actionTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActionFilter(type)}
                style={{
                  padding: '7px 14px', borderRadius: '6px',
                  fontSize: '12px', fontWeight: '600',
                  border: actionFilter === type ? '1.5px solid #D32F2F' : '1.5px solid #E5E7EB',
                  background: actionFilter === type ? '#FFF0ED' : 'white',
                  color: actionFilter === type ? '#D32F2F' : '#6B7280',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="search-box">
            <Search />
            <input
              type="text"
              placeholder="Search by user, target, module…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Action</th>
              <th>Performed By</th>
              <th>Target / Detail</th>
              <th>Module</th>
              <th>IP Address</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '48px', color: '#9CA3AF' }}>
                  No audit logs found.
                </td>
              </tr>
            ) : (
              filtered.map((log, idx) => {
                const meta = ACTION_ICONS[log.action] || ACTION_ICONS.UPDATE;
                const IconComp = meta.icon;
                return (
                  <tr key={log.id}>
                    <td style={{ color: '#9CA3AF', fontWeight: 500 }}>{idx + 1}</td>
                    <td>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '7px',
                        padding: '5px 12px', borderRadius: '5px',
                        fontSize: '12px', fontWeight: 700,
                        background: meta.bg, color: meta.color,
                      }}>
                        <IconComp size={13} />
                        {log.action}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{log.user}</td>
                    <td style={{ color: '#6B7280' }}>{log.target}</td>
                    <td>
                      <span style={{
                        padding: '4px 10px', borderRadius: '4px',
                        fontSize: '12px', fontWeight: 600,
                        background: '#F3F4F6', color: '#374151',
                      }}>{log.module}</span>
                    </td>
                    <td style={{ fontFamily: 'monospace', fontSize: '13px', color: '#6B7280' }}>{log.ip}</td>
                    <td style={{ color: '#6B7280', fontSize: '13px' }}>{log.timestamp}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* Footer */}
        <div className="pagination-container">
          <span style={{ fontSize: '13px', color: '#6B7280' }}>
            Showing <strong>{filtered.length}</strong> of <strong>{MOCK_LOGS.length}</strong> records
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuditTrail;
