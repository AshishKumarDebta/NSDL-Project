import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, Download, Calendar, ArrowRight } from 'lucide-react';

const MOCK_DATA = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  sNo: i + 1,
  username: 'john_doe',
  employeeId: `EMP9219${i + 1}`,
  employeeName: ['Carson Darrin', 'Ashy Handgun', 'Larry Doe', 'Sara Soudan', 'Joseph William', 'Penjani Inyene', 'Omar Darobe'][i % 7],
  mobileNumber: '+91 9238732872',
  emailId: 'johndoe@gmail.com',
  details: {
    userRole: i % 2 === 0 ? 'Maker' : 'Checker',
    employeeName: 'Sachin Sharma',
    emailAddress: 'sachinsharmaa@gmail.com',
    updatedBy: 'Admin',
    updatedDate: '12.09.2024',
    status: '-',
    operationType: '-',
    createdBy: 'Admin',
    creationDate: '11.09.2024',
    mobileNumber: '+91 98368 092118',
    action: '-',
    remarks: 'Test Remarks'
  }
}));

const UserRequest = () => {
  const [searchMode, setSearchMode] = useState('date');
  const [expandedRows, setExpandedRows] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(6);
  const [goToPage, setGoToPage] = useState('9');

  const toggleRow = (id) => {
    setExpandedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const renderPagination = () => {
    return (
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
    );
  };

  return (
    <div style={containerStyle}>
      {/* Breadcrumbs */}
      <div style={breadcrumbStyle}>
        Bank User Management / <span style={{ color: '#333', fontWeight: '500' }}>User Request</span>
      </div>

      {/* Title */}
      <h2 style={pageTitleStyle}>User Request</h2>

      {/* Filter Section */}
      <div style={filterSectionStyle}>
        <div style={radioGroupStyle}>
          <label style={radioLabelStyle}>
            <input 
              type="radio" 
              name="searchMode" 
              checked={searchMode === 'date'} 
              onChange={() => setSearchMode('date')}
              style={radioInputStyle}
            />
            Search by Date Range
          </label>
          <label style={radioLabelStyle}>
            <input 
              type="radio" 
              name="searchMode" 
              checked={searchMode === 'username'} 
              onChange={() => setSearchMode('username')}
              style={radioInputStyle}
            />
            Search by User Name
          </label>
        </div>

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
            <select style={dropdownStyle}>
              <option>User Type</option>
              <option>Bank User</option>
              <option>CBC</option>
              <option>CBC Maker</option>
              <option>Master Distributor</option>
              <option>Distributor</option>
              <option>Agent</option>
            </select>
            <ChevronDown size={16} style={dropdownIconStyle} />
          </div>

          <div style={dropdownWrapperStyle}>
            <select style={dropdownStyle}>
              <option>Status</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
            <ChevronDown size={16} style={dropdownIconStyle} />
          </div>

          <button style={downloadBtnStyle}>
            <Download size={16} />
            Download Excel
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div style={tableCardStyle}>
        <table style={tableStyle}>
          <thead>
            <tr style={theadTrStyle}>
              <th style={{...thStyle, width: '60px'}}>S. No. <ChevronDown size={12} style={sortIconStyle} /></th>
              <th style={thStyle}>Username <ChevronDown size={12} style={sortIconStyle} /></th>
              <th style={thStyle}>Employee ID <ChevronDown size={12} style={sortIconStyle} /></th>
              <th style={thStyle}>Employee Name <ChevronDown size={12} style={sortIconStyle} /></th>
              <th style={thStyle}>Mobile Number <ChevronDown size={12} style={sortIconStyle} /></th>
              <th style={thStyle}>Email ID <ChevronDown size={12} style={sortIconStyle} /></th>
              <th style={{...thStyle, textAlign: 'center'}}>Expand</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_DATA.slice(0, 8).map((row) => (
              <React.Fragment key={row.id}>
                <tr style={trStyle}>
                  <td style={tdStyle}>{row.sNo}</td>
                  <td style={tdStyle}>{row.username}</td>
                  <td style={tdStyle}>{row.employeeId}</td>
                  <td style={tdStyle}>
                    <div style={nameCellStyle}>
                      <div style={avatarStyle}>
                        <img 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${row.employeeName}`} 
                          alt="" 
                          style={{width: '100%', height: '100%'}} 
                        />
                      </div>
                      {row.employeeName}
                    </div>
                  </td>
                  <td style={tdStyle}>{row.mobileNumber}</td>
                  <td style={tdStyle}>{row.emailId}</td>
                  <td style={{...tdStyle, textAlign: 'center'}}>
                    <button onClick={() => toggleRow(row.id)} style={expandBtnStyle}>
                      {expandedRows.includes(row.id) ? <ChevronUp size={20} color="#8B0000" /> : <ChevronDown size={20} color="#718096" />}
                    </button>
                  </td>
                </tr>
                {expandedRows.includes(row.id) && (
                  <tr>
                    <td colSpan={7} style={expandedRowStyle}>
                      <div style={detailsGridStyle}>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>User Role</span>
                          <span style={detailValueStyle}>{row.details.userRole}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Employee Name</span>
                          <span style={detailValueStyle}>{row.details.employeeName}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Email Address</span>
                          <span style={detailValueStyle}>{row.details.emailAddress}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Updated By</span>
                          <span style={detailValueStyle}>{row.details.updatedBy}</span>
                        </div>
                        
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Updated Date</span>
                          <span style={detailValueStyle}>{row.details.updatedDate}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Status</span>
                          <span style={detailValueStyle}>{row.details.status}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Operation Type</span>
                          <span style={detailValueStyle}>{row.details.operationType}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Created By</span>
                          <span style={detailValueStyle}>{row.details.createdBy}</span>
                        </div>

                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Creation Date</span>
                          <span style={detailValueStyle}>{row.details.creationDate}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Mobile Number</span>
                          <span style={detailValueStyle}>{row.details.mobileNumber}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Action</span>
                          <span style={detailValueStyle}>{row.details.action}</span>
                        </div>
                        <div style={detailItemStyle}>
                          <span style={detailLabelStyle}>Remarks</span>
                          <span style={detailValueStyle}>{row.details.remarks}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
        
        {renderPagination()}
      </div>
    </div>
  );
};

// ─── STYLES ──────────────────────────────────────────────────────────────────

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
  fontSize: '24px',
  fontWeight: '700',
  color: '#333',
  marginBottom: '24px',
};

const filterSectionStyle = {
  marginBottom: '30px',
};

const radioGroupStyle = {
  display: 'flex',
  gap: '24px',
  marginBottom: '20px',
};

const radioLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '14px',
  color: '#333',
  cursor: 'pointer',
  fontWeight: '500',
};

const radioInputStyle = {
  accentColor: '#8B0000',
  width: '18px',
  height: '18px',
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
  position: 'relative',
  width: '200px',
};

const dropdownStyle = {
  width: '100%',
  padding: '10px 12px',
  paddingRight: '30px',
  border: '1px solid #E2E8F0',
  borderRadius: '6px',
  fontSize: '14px',
  appearance: 'none',
  backgroundColor: '#fff',
  outline: 'none',
  color: '#666',
};

const dropdownIconStyle = {
  position: 'absolute',
  right: '10px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#999',
  pointerEvents: 'none',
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

const expandBtnStyle = {
  padding: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
};

const expandedRowStyle = {
  padding: '30px 40px',
  backgroundColor: '#fff',
  borderBottom: '1px solid #EDF2F7',
};

const detailsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '30px',
};

const detailItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const detailLabelStyle = {
  fontSize: '13px',
  color: '#718096',
  fontWeight: '500',
};

const detailValueStyle = {
  fontSize: '14px',
  color: '#2D3748',
  fontWeight: '500',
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

export default UserRequest;
