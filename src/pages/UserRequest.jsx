import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronUp, ChevronDown } from 'lucide-react';

const ALL_USERS = [
  { id: 1, firstName: 'Krishna',  lastName: 'Das',     userName: 'SP028',   mobile: '809829919',  email: 'Krishna@gmail.com',  role: 'Maker',   dateCreated: '19/06/2024', status: 'Active' },
  { id: 2, firstName: 'Aarav',    lastName: 'Patel',   userName: 'SP029',   mobile: '987654321',  email: 'aarav@gmail.com',    role: 'Checker', dateCreated: '20/06/2024', status: 'Pending' },
  { id: 3, firstName: 'Adeline',  lastName: 'Ballard', userName: 'Adeline', mobile: '9999888800', email: 'Adeline@gmail.com',  role: 'CBC',     dateCreated: '12/09/2025', status: 'Active' },
  { id: 4, firstName: 'Rohit',    lastName: 'Sharma',  userName: 'RS045',   mobile: '9876543210', email: 'rohit@gmail.com',    role: 'Maker',   dateCreated: '01/01/2025', status: 'Pending' },
  { id: 5, firstName: 'Priya',    lastName: 'Singh',   userName: 'PS060',   mobile: '9123456789', email: 'priya@gmail.com',    role: 'Checker', dateCreated: '15/03/2025', status: 'Active' },
  { id: 6, firstName: 'Amit',     lastName: 'Kumar',   userName: 'AK071',   mobile: '9988776655', email: 'amit@gmail.com',     role: 'CBC',     dateCreated: '22/11/2024', status: 'Active' },
  { id: 7, firstName: 'Sunita',   lastName: 'Rao',     userName: 'SR082',   mobile: '9001122334', email: 'sunita@gmail.com',   role: 'Maker',   dateCreated: '10/02/2025', status: 'Pending' },
  { id: 8, firstName: 'Deepak',   lastName: 'Verma',   userName: 'DV093',   mobile: '9112233445', email: 'deepak@gmail.com',   role: 'Checker', dateCreated: '05/04/2025', status: 'Active' },
  { id: 9, firstName: 'Meena',    lastName: 'Joshi',   userName: 'MJ104',   mobile: '9223344556', email: 'meena@gmail.com',    role: 'CBC',     dateCreated: '18/07/2024', status: 'Active' },
  { id: 10, firstName: 'Rakesh',  lastName: 'Gupta',   userName: 'RG115',   mobile: '9334455667', email: 'rakesh@gmail.com',   role: 'Maker',   dateCreated: '30/08/2024', status: 'Pending' },
];

const PAGE_SIZES = [5, 10, 20];

const SortIcon = ({ field, sortField, sortDir }) => {
  if (sortField !== field) return <span style={{ color: '#D1D5DB', marginLeft: '4px' }}>↕</span>;
  return sortDir === 'asc'
    ? <ChevronUp size={13} style={{ marginLeft: '4px', color: '#D32F2F' }} />
    : <ChevronDown size={13} style={{ marginLeft: '4px', color: '#D32F2F' }} />;
};

const UserRequest = () => {
  const navigate = useNavigate();
  const [searchMode, setSearchMode] = useState('username');
  const [searchText, setSearchText] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [sortField, setSortField] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  // Filter + sort
  const filtered = useMemo(() => {
    let list = [...ALL_USERS];

    if (searchMode === 'username' && searchText.trim()) {
      const q = searchText.toLowerCase();
      list = list.filter(u =>
        u.userName.toLowerCase().includes(q) ||
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLowerCase().includes(q)
      );
    }

    if (searchMode === 'date' && (dateFrom || dateTo)) {
      list = list.filter(u => {
        const [d, m, y] = u.dateCreated.split('/');
        const date = new Date(`${y}-${m}-${d}`);
        if (dateFrom && date < new Date(dateFrom)) return false;
        if (dateTo && date > new Date(dateTo)) return false;
        return true;
      });
    }

    if (sortField) {
      list.sort((a, b) => {
        const va = a[sortField]?.toString().toLowerCase() ?? '';
        const vb = b[sortField]?.toString().toLowerCase() ?? '';
        return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      });
    }

    return list;
  }, [searchText, searchMode, dateFrom, dateTo, sortField, sortDir]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  // Checkbox logic
  const allOnPageSelected = paginated.length > 0 && paginated.every(u => selectedIds.includes(u.id));
  const toggleAll = () => {
    if (allOnPageSelected) {
      setSelectedIds(ids => ids.filter(id => !paginated.find(u => u.id === id)));
    } else {
      setSelectedIds(ids => [...new Set([...ids, ...paginated.map(u => u.id)])]);
    }
  };
  const toggleOne = (id) => setSelectedIds(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]);

  const pageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  };

  return (
    <div>
      <div className="breadcrumb">
        User Management &rsaquo; <span className="active">User Request</span>
      </div>

      <h2 className="page-title" style={{ fontSize: '18px', fontWeight: '700' }}>User Request</h2>

      <div className="table-controls">
        {/* Search mode toggle */}
        <div className="radio-group">
          <label className="radio-label">
            <input type="radio" name="searchMode" checked={searchMode === 'date'}
              onChange={() => { setSearchMode('date'); setSearchText(''); setPage(1); }} />
            Search by Date Range
          </label>
          <label className="radio-label">
            <input type="radio" name="searchMode" checked={searchMode === 'username'}
              onChange={() => { setSearchMode('username'); setDateFrom(''); setDateTo(''); setPage(1); }} />
            Search by User Name
          </label>
        </div>

        {/* Search inputs */}
        {searchMode === 'username' ? (
          <div className="search-box">
            <Search />
            <input
              type="text"
              placeholder="Search by name or username…"
              value={searchText}
              onChange={e => { setSearchText(e.target.value); setPage(1); }}
            />
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#6B7280', marginBottom: '6px' }}>From</label>
              <input type="date" className="input-field" style={{ padding: '10px 14px' }}
                value={dateFrom} onChange={e => { setDateFrom(e.target.value); setPage(1); }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#6B7280', marginBottom: '6px' }}>To</label>
              <input type="date" className="input-field" style={{ padding: '10px 14px' }}
                value={dateTo} onChange={e => { setDateTo(e.target.value); setPage(1); }} />
            </div>
            <button
              onClick={() => { setDateFrom(''); setDateTo(''); setPage(1); }}
              style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid #E5E7EB', background: 'white', fontSize: '13px', fontWeight: 600, color: '#6B7280', cursor: 'pointer' }}>
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '48px', textAlign: 'center' }}>
                <input type="checkbox" checked={allOnPageSelected} onChange={toggleAll}
                  style={{ accentColor: '#D32F2F', width: '15px', height: '15px', cursor: 'pointer' }} />
              </th>
              {[
                { key: 'firstName', label: 'First Name' },
                { key: 'lastName', label: 'Last Name' },
                { key: 'userName', label: 'User Name' },
                { key: 'mobile', label: 'Mobile No.' },
                { key: 'email', label: 'Email ID' },
                { key: 'role', label: 'Role' },
                { key: 'dateCreated', label: 'Date Created' },
                { key: 'status', label: 'Status' },
              ].map(col => (
                <th key={col.key} onClick={() => handleSort(col.key)}
                  style={{ cursor: 'pointer', userSelect: 'none' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    {col.label}
                    <SortIcon field={col.key} sortField={sortField} sortDir={sortDir} />
                  </span>
                </th>
              ))}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={10} style={{ textAlign: 'center', padding: '48px', color: '#9CA3AF' }}>
                  No users match your search.
                </td>
              </tr>
            ) : (
              paginated.map(user => (
                <tr key={user.id} className={selectedIds.includes(user.id) ? 'selected' : ''}>
                  <td style={{ textAlign: 'center' }}>
                    <input type="checkbox" checked={selectedIds.includes(user.id)} onChange={() => toggleOne(user.id)}
                      style={{ accentColor: '#D32F2F', width: '15px', height: '15px', cursor: 'pointer' }} />
                  </td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td style={{ fontWeight: 600 }}>{user.userName}</td>
                  <td>{user.mobile}</td>
                  <td>{user.email}</td>
                  <td>
                    <span style={{ padding: '3px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, background: '#F3F4F6', color: '#374151' }}>
                      {user.role}
                    </span>
                  </td>
                  <td>{user.dateCreated}</td>
                  <td>
                    <span style={{
                      padding: '3px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                      background: user.status === 'Active' ? '#F0FDF4' : '#FFFBEB',
                      color: user.status === 'Active' ? '#16A34A' : '#D97706',
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <span className="action-link" onClick={() => navigate(`/users/requests/${user.id}`)}>
                      View Details
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination-container">
          <div className="pagination-left">
            <span>Rows per page</span>
            <select className="page-select" value={pageSize}
              onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>
              {PAGE_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <span style={{ color: '#9CA3AF' }}>
              {filtered.length === 0 ? '0' : `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filtered.length)}`} of {filtered.length}
            </span>
          </div>
          <div className="pagination-right">
            <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&#8249;</button>
            {pageNumbers().map(n => (
              <button key={n} className={`page-btn ${n === page ? 'active' : ''}`} onClick={() => setPage(n)}>{n}</button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>&#8250;</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRequest;
