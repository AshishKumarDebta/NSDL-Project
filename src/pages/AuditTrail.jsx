import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download, ChevronDown, Calendar, ArrowRight } from 'lucide-react';

const MOCK_AUDIT = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  sNo: i + 1,
  fieldName: 'john_doe',
  username: 'john_doe',
  userId: 'EMP92198',
  adminName: ['Carson Darrin', 'Ashy Handgun', 'Larry Doe', 'Carson Darrin', 'Sara Soudan', 'Joseph William', 'Penjani Inyene', 'Omar Darobe'][i],
  adminId: 'EMP92198',
  createdDate: '16.07.2025',
  updatedDate: '15.08.2025'
}));

const AuditTrail = () => {
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(10);
  const [goToPage, setGoToPage] = useState('9');

  return (
    <div style={containerStyle}>
      {/* Breadcrumbs */}
      <div style={breadcrumbStyle}>
        Bank User Management / <span style={{ color: '#333', fontWeight: '500' }}>Audit Trail</span>
      </div>

      {/* Title */}
      <h2 style={pageTitleStyle}>
        <ArrowLeft 
          style={{ cursor: 'pointer', marginRight: '12px' }} 
          onClick={() => navigate('/dashboard')} 
          size={20}
        />
        Audit Trail
      </h2>

      {/* Filter Section */}
      <div style={filterSectionStyle}>
        <div style={filterRowStyle}>
          <div style={searchWrapperStyle}>
            <Search size={18} style={searchIconStyle} />
            <input type="text" placeholder="Search here" style={searchInputStyle} />
          </div>

          <div style={dateRangeWrapperStyle}>
            <input type="text" placeholder="Start date" style={dateInputStyle} />
            <ArrowRight size={14} color="#999" />
            <input type="text" placeholder="End date" style={dateInputStyle} />
            <Calendar size={18} color="#999" style={{ marginLeft: '8px' }} />
          </div>

          <div style={dropdownWrapperStyle}>
            <input type="text" placeholder="User Name" style={dropdownStyle} />
          </div>

          <button style={downloadBtnStyle}>
            <Download size={16} />
            Download Excel
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div style={tableCardStyle}>
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadTrStyle}>
                <th style={thStyle}>S. No.</th>
                <th style={thStyle}>Field Name <ChevronDown size={12} style={sortIconStyle} /></th>
                <th style={thStyle}>Username <ChevronDown size={12} style={sortIconStyle} /></th>
                <th style={thStyle}>User ID <ChevronDown size={12} style={sortIconStyle} /></th>
                <th style={thStyle}>Admin Name <ChevronDown size={12} style={sortIconStyle} /></th>
                <th style={thStyle}>Admin ID <ChevronDown size={12} style={sortIconStyle} /></th>
                <th style={thStyle}>Created Date <ChevronDown size={12} style={sortIconStyle} /></th>
                <th style={thStyle}>Updated Date <ChevronDown size={12} style={sortIconStyle} /></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_AUDIT.map((row) => (
                <tr key={row.id} style={trStyle}>
                  <td style={tdStyle}>{row.sNo}</td>
                  <td style={tdStyle}>{row.fieldName}</td>
                  <td style={tdStyle}>{row.username}</td>
                  <td style={tdStyle}>{row.userId}</td>
                  <td style={tdStyle}>
                    <div style={nameCellStyle}>
                      <div style={avatarStyle}>
                        <img 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${row.adminName}`} 
                          alt="" 
                          style={{width: '100%', height: '100%'}} 
                        />
                      </div>
                      {row.adminName}
                    </div>
                  </td>
                  <td style={tdStyle}>{row.adminId}</td>
                  <td style={tdStyle}>{row.createdDate}</td>
                  <td style={tdStyle}>{row.updatedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={paginationWrapperStyle}>
          <div style={paginationLeftStyle}>
            <span style={paginationLabelStyle}>Row per page</span>
            <div style={selectWrapperStyle}>
              <select 
                value={pageSize} 
                onChange={(e) => setPageSize(Number(e.target.value))}
                style={selectStyle}
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <ChevronDown size={14} style={selectIconStyle} />
            </div>
            <span style={paginationLabelStyle}>Go to</span>
            <input 
              type="text" 
              value={goToPage} 
              onChange={(e) => setGoToPage(e.target.value)}
              style={goToInputStyle}
            />
          </div>
          
          <div style={paginationRightStyle}>
            <button style={pageBtnStyle}>&#8249;</button>
            <button style={pageBtnStyle}>1</button>
            <span style={ellipsisStyle}>...</span>
            <button style={pageBtnStyle}>4</button>
            <button style={pageBtnStyle}>5</button>
            <button style={{...pageBtnStyle, ...pageBtnActiveStyle}}>6</button>
            <button style={pageBtnStyle}>7</button>
            <button style={pageBtnStyle}>8</button>
            <span style={ellipsisStyle}>...</span>
            <button style={pageBtnStyle}>50</button>
            <button style={pageBtnStyle}>&#8250;</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── STYLES (Reused for consistency) ────────────────────────────────────────

const containerStyle = {
  padding: '10px 0',
  fontFamily: "'Inter', sans-serif",
};

const breadcrumbStyle = {
  fontSize: '13px',
  color: '#999',
  marginBottom: '20px',
};

const pageTitleStyle = {
  display: 'flex',
  alignItems: 'center',
  fontSize: '24px',
  fontWeight: '700',
  color: '#333',
  marginBottom: '24px',
};

const filterSectionStyle = {
  marginBottom: '30px',
};

const filterRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  flexWrap: 'wrap',
};

const searchWrapperStyle = {
  position: 'relative',
  width: '240px',
};

const searchIconStyle = {
  position: 'absolute',
  left: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#999',
};

const searchInputStyle = {
  width: '100%',
  padding: '10px 12px 10px 40px',
  border: '1px solid #E2E8F0',
  borderRadius: '6px',
  fontSize: '14px',
  outline: 'none',
};

const dateRangeWrapperStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 12px',
  border: '1px solid #E2E8F0',
  borderRadius: '6px',
  backgroundColor: '#fff',
  width: '340px',
};

const dateInputStyle = {
  border: 'none',
  outline: 'none',
  fontSize: '14px',
  width: '100px',
  color: '#333',
};

const dropdownWrapperStyle = {
  width: '200px',
};

const dropdownStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #E2E8F0',
  borderRadius: '6px',
  fontSize: '14px',
  backgroundColor: '#fff',
  outline: 'none',
  color: '#333',
};

const downloadBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 20px',
  backgroundColor: '#8B0000',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  marginLeft: 'auto',
};

const tableCardStyle = {
  backgroundColor: '#fff',
  borderRadius: '12px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  overflow: 'hidden',
  border: '1px solid #F0F0F0',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  minWidth: '1200px',
};

const theadTrStyle = {
  backgroundColor: '#F9FAFB',
};

const thStyle = {
  padding: '16px 24px',
  textAlign: 'left',
  fontSize: '13px',
  fontWeight: '600',
  color: '#4A5568',
  borderBottom: '1px solid #EDF2F7',
  whiteSpace: 'nowrap',
};

const sortIconStyle = {
  marginLeft: '4px',
  color: '#CBD5E0',
  verticalAlign: 'middle',
};

const trStyle = {
  borderBottom: '1px solid #F7FAFC',
};

const tdStyle = {
  padding: '20px 24px',
  fontSize: '14px',
  color: '#4A5568',
};

const nameCellStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  fontWeight: '500',
};

const avatarStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  backgroundColor: '#E2E8F0',
  overflow: 'hidden',
};

const paginationWrapperStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '20px 32px',
  backgroundColor: '#fff',
};

const paginationLeftStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
};

const paginationLabelStyle = {
  fontSize: '13px',
  color: '#718096',
};

const selectWrapperStyle = {
  position: 'relative',
};

const selectStyle = {
  padding: '6px 30px 6px 12px',
  fontSize: '13px',
  border: '1px solid #E2E8F0',
  borderRadius: '4px',
  appearance: 'none',
  backgroundColor: '#fff',
  outline: 'none',
  fontWeight: '500',
};

const selectIconStyle = {
  position: 'absolute',
  right: '8px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#718096',
  pointerEvents: 'none',
};

const goToInputStyle = {
  width: '50px',
  padding: '6px',
  textAlign: 'center',
  border: '1px solid #E2E8F0',
  borderRadius: '4px',
  fontSize: '13px',
  outline: 'none',
  fontWeight: '500',
};

const paginationRightStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
};

const pageBtnStyle = {
  minWidth: '32px',
  height: '32px',
  padding: '0 8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '4px',
  fontSize: '13px',
  color: '#718096',
  fontWeight: '500',
  border: '1px solid transparent',
};

const pageBtnActiveStyle = {
  border: '1px solid #8B0000',
  color: '#8B0000',
  backgroundColor: '#fff',
};

const ellipsisStyle = {
  padding: '0 4px',
  color: '#CBD5E0',
};

const ArrowLeft = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
  </svg>
);

export default AuditTrail;
