import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, X } from 'lucide-react';

const ALL_USERS = {
  1: { id: 1, firstName: 'Krishna',  lastName: 'Das',     userName: 'SP028',   mobile: '+91-809829919',  email: 'Krishna@gmail.com',  role: 'Maker',   dateCreated: '19/06/2024', submissionDate: '22/06/2024', status: 'Active',  pan: 'AAAAA0001A', aadhaar: 'XXXX XXXX XXXX 1111', city: 'Mumbai',     state: 'Maharashtra', pin: '400001', address: '123, MG Road, Andheri West, Mumbai 400001', fatherName: 'Ram Das',     dob: '15-05-1985', doi: '10-01-2020', gstin: 'NA' },
  2: { id: 2, firstName: 'Aarav',    lastName: 'Patel',   userName: 'SP029',   mobile: '+91-987654321',  email: 'aarav@gmail.com',    role: 'Checker', dateCreated: '20/06/2024', submissionDate: '25/06/2024', status: 'Pending', pan: 'BBBBB0002B', aadhaar: 'XXXX XXXX XXXX 2222', city: 'Ahmedabad',  state: 'Gujarat',     pin: '380001', address: '45, CG Road, Navrangpura, Ahmedabad 380001', fatherName: 'Suresh Patel', dob: '20-08-1990', doi: '05-03-2021', gstin: 'NA' },
  3: { id: 3, firstName: 'Adeline',  lastName: 'Ballard', userName: 'Adeline', mobile: '+91-9999888800', email: 'Adeline@gmail.com',  role: 'CBC',     dateCreated: '12/09/2025', submissionDate: '15/09/2025', status: 'Active',  pan: 'CCCCC0003C', aadhaar: 'XXXX XXXX XXXX 7463', city: 'Bhubaneswar', state: 'Odisha',       pin: '751024', address: 'Plot No. E-12, SRB Tower, 11th Floor Infocity, Bhubaneswar 751024', fatherName: 'Alex Doe', dob: '21-02-2000', doi: '22-02-2025', gstin: 'NA' },
  4: { id: 4, firstName: 'Rohit',    lastName: 'Sharma',  userName: 'RS045',   mobile: '+91-9876543210', email: 'rohit@gmail.com',    role: 'Maker',   dateCreated: '01/01/2025', submissionDate: '05/01/2025', status: 'Pending', pan: 'DDDDD0004D', aadhaar: 'XXXX XXXX XXXX 4444', city: 'Delhi',      state: 'Delhi',       pin: '110001', address: '78, Connaught Place, New Delhi 110001', fatherName: 'Vijay Sharma', dob: '12-12-1988', doi: '01-06-2022', gstin: 'NA' },
  5: { id: 5, firstName: 'Priya',    lastName: 'Singh',   userName: 'PS060',   mobile: '+91-9123456789', email: 'priya@gmail.com',    role: 'Checker', dateCreated: '15/03/2025', submissionDate: '18/03/2025', status: 'Active',  pan: 'EEEEE0005E', aadhaar: 'XXXX XXXX XXXX 5555', city: 'Bangalore',  state: 'Karnataka',   pin: '560001', address: '22, MG Road, Bangalore 560001', fatherName: 'Anil Singh', dob: '07-07-1995', doi: '15-08-2023', gstin: 'NA' },
};

const ConfirmModal = ({ type, name, onConfirm, onCancel }) => (
  <div style={{
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  }}>
    <div style={{
      background: 'white', borderRadius: '12px', padding: '32px', width: '420px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.2)', position: 'relative',
    }}>
      <button onClick={onCancel} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}>
        <X size={20} />
      </button>

      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        {type === 'approve' ? (
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <CheckCircle size={28} color="#16A34A" />
          </div>
        ) : (
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <XCircle size={28} color="#DC2626" />
          </div>
        )}
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1F2937', marginBottom: '8px' }}>
          {type === 'approve' ? 'Approve User?' : 'Reject User?'}
        </h3>
        <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.6 }}>
          {type === 'approve'
            ? `Are you sure you want to approve ${name}? This action will grant them portal access.`
            : `Are you sure you want to reject ${name}? This action cannot be undone.`}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button onClick={onCancel} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1.5px solid #E5E7EB', background: 'white', fontWeight: 600, fontSize: '14px', cursor: 'pointer', color: '#374151' }}>
          Cancel
        </button>
        <button onClick={onConfirm} style={{
          flex: 1, padding: '12px', borderRadius: '8px', border: 'none', fontWeight: 600, fontSize: '14px', cursor: 'pointer',
          background: type === 'approve' ? '#16A34A' : '#DC2626', color: 'white',
        }}>
          {type === 'approve' ? 'Yes, Approve' : 'Yes, Reject'}
        </button>
      </div>
    </div>
  </div>
);

const SuccessModal = ({ type, name, onClose }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
    <div style={{ background: 'white', borderRadius: '12px', padding: '40px 32px', width: '360px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
      {type === 'approve' ? (
        <CheckCircle size={52} color="#16A34A" style={{ margin: '0 auto 16px' }} />
      ) : (
        <XCircle size={52} color="#DC2626" style={{ margin: '0 auto 16px' }} />
      )}
      <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1F2937', marginBottom: '8px' }}>
        {type === 'approve' ? 'Approved!' : 'Rejected!'}
      </h3>
      <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '24px' }}>
        {name} has been {type === 'approve' ? 'approved successfully.' : 'rejected.'}
      </p>
      <button onClick={onClose} style={{ padding: '12px 32px', borderRadius: '8px', background: '#D32F2F', color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer', fontSize: '14px' }}>
        Done
      </button>
    </div>
  </div>
);

const KV = ({ label, value }) => (
  <div className="tab-key-value">
    <div className="key">{label} :</div>
    <div className="value">{value}</div>
  </div>
);

const UserProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('basic');
  const [modal, setModal] = useState(null); // 'approve' | 'reject' | 'success-approve' | 'success-reject'

  const user = ALL_USERS[id] || ALL_USERS[3]; // fallback to Adeline
  const fullName = `${user.firstName} ${user.lastName}`;

  const handleConfirm = (type) => {
    setModal(type === 'approve' ? 'success-approve' : 'success-reject');
  };

  const handleSuccessClose = () => {
    setModal(null);
    navigate('/users/requests');
  };

  const TABS = ['basic', 'pan', 'aadhaar', 'matching', 'geo', 'browser'];
  const TAB_LABELS = {
    basic: 'Basic Details', pan: 'PAN Details', aadhaar: 'Aadhar Details',
    matching: 'Matching Details', geo: 'Geo-Tagging Analysis', browser: 'Browser Data',
  };

  return (
    <div>
      {modal === 'approve' && <ConfirmModal type="approve" name={fullName} onConfirm={() => handleConfirm('approve')} onCancel={() => setModal(null)} />}
      {modal === 'reject'  && <ConfirmModal type="reject"  name={fullName} onConfirm={() => handleConfirm('reject')}  onCancel={() => setModal(null)} />}
      {modal === 'success-approve' && <SuccessModal type="approve" name={fullName} onClose={handleSuccessClose} />}
      {modal === 'success-reject'  && <SuccessModal type="reject"  name={fullName} onClose={handleSuccessClose} />}

      <div className="breadcrumb">
        User Management &rsaquo;{' '}
        <span style={{ cursor: 'pointer', color: '#D32F2F' }} onClick={() => navigate('/users/requests')}>User Request</span>
        {' '}&rsaquo; <span className="active">Profile Details</span>
      </div>

      <h2 className="page-title">
        <ArrowLeft style={{ cursor: 'pointer', width: '20px', height: '20px' }} onClick={() => navigate('/users/requests')} />
        Profile Details
      </h2>

      {/* Top Grid */}
      <div className="profile-header-grid">
        {/* Left — Avatar card */}
        <div className="profile-card">
          <div className="badge-active" style={{
            background: user.status === 'Active' ? '#F0FDF4' : '#FFFBEB',
            color: user.status === 'Active' ? '#16A34A' : '#D97706',
          }}>
            {user.status}
          </div>
          <div className="profile-avatar-container">
            <div className="avatar-wrapper">
              <img src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${user.userName}`} alt={fullName} />
            </div>
            <h3>{fullName}</h3>
            <p>User Name : {user.userName}</p>
            <p style={{ marginTop: '4px', fontSize: '12px', color: '#9CA3AF' }}>{user.role}</p>
          </div>
          <div className="contact-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span style={{ fontSize: '13px' }}>{user.email}</span>
            </div>
          </div>
          <div className="contact-row" style={{ borderBottom: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 9.1 19.79 19.79 0 0 1 1.06 4.5 2 2 0 0 1 3 2.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span style={{ fontSize: '13px' }}>{user.mobile}</span>
            </div>
          </div>
        </div>

        {/* Right — Personal Details */}
        <div className="profile-card">
          <h3 className="profile-card-title">Personal Details</h3>
          <div className="details-row">
            <div className="detail-item">
              <div className="detail-label">PAN</div>
              <div className="detail-value">{user.pan}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Aadhaar</div>
              <div className="detail-value">{user.aadhaar}</div>
            </div>
          </div>
          <div className="details-row">
            <div className="detail-item">
              <div className="detail-label">Created Date</div>
              <div className="detail-value">{user.dateCreated}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Submission Date</div>
              <div className="detail-value">{user.submissionDate}</div>
            </div>
          </div>
          <div className="details-row">
            <div className="detail-item">
              <div className="detail-label">City</div>
              <div className="detail-value">{user.city}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">State</div>
              <div className="detail-value">{user.state}</div>
            </div>
          </div>
          <div className="details-row">
            <div className="detail-item" style={{ gridColumn: 'span 2' }}>
              <div className="detail-label">Address</div>
              <div className="detail-value">{user.address}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs-header">
          {TABS.map(t => (
            <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {/* Basic Details */}
          {activeTab === 'basic' && (
            <div className="tab-grid-layout" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <KV label="Name"    value={fullName} />
                <KV label="GSTIN"   value={user.gstin} />
                <KV label="PIN"     value={user.pin} />
                <KV label="Role"    value={user.role} />
              </div>
              <div>
                <KV label="City"    value={user.city} />
                <KV label="State"   value={user.state} />
                <KV label="Address" value={user.address} />
              </div>
            </div>
          )}

          {/* PAN Details */}
          {activeTab === 'pan' && (
            <div className="tab-grid-layout">
              <div>
                <KV label="Name"       value={fullName} />
                <KV label="PAN Number" value={user.pan} />
                <KV label="DOI"        value={user.doi} />
              </div>
              <div className="image-preview-group">
                <div className="image-preview-box">
                  <img src="https://images.unsplash.com/photo-1620065096536-6e3e5066a3ba?q=80&w=400&auto=format&fit=crop" alt="PAN Front" style={{ filter: 'hue-rotate(180deg) blur(1px)' }} />
                </div>
                <div className="image-preview-box">
                  <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop" alt="PAN Back" style={{ filter: 'grayscale(0.5) blur(1px)' }} />
                </div>
              </div>
            </div>
          )}

          {/* Aadhaar Details */}
          {activeTab === 'aadhaar' && (
            <div className="tab-grid-layout">
              <div>
                <KV label="Name"           value={fullName} />
                <KV label="Father Name"    value={user.fatherName} />
                <KV label="Aadhaar Number" value={user.aadhaar} />
                <KV label="DOB"            value={user.dob} />
                <KV label="DOI"            value={user.doi} />
              </div>
              <div className="image-preview-group">
                <div className="image-preview-box">
                  <img src="https://images.unsplash.com/photo-1616056586022-77ebaa2454a3?q=80&w=400&auto=format&fit=crop" alt="Aadhaar Front" style={{ filter: 'hue-rotate(90deg) contrast(1.2)' }} />
                </div>
                <div className="image-preview-box">
                  <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400&auto=format&fit=crop" alt="Aadhaar Back" style={{ filter: 'hue-rotate(90deg) contrast(1.1)' }} />
                </div>
              </div>
            </div>
          )}

          {/* Matching Details */}
          {activeTab === 'matching' && (
            <div>
              {[
                { field: 'Name Match',       pan: fullName, aadhaar: fullName,      status: 'Matched' },
                { field: 'DOB Match',        pan: user.doi, aadhaar: user.dob,      status: 'Matched' },
                { field: 'Address Match',    pan: user.address.slice(0, 30) + '…', aadhaar: user.address.slice(0, 30) + '…', status: 'Matched' },
                { field: 'Father Name',      pan: 'N/A',    aadhaar: user.fatherName, status: 'N/A' },
              ].map(row => (
                <div key={row.field} style={{ display: 'grid', gridTemplateColumns: '200px 1fr 1fr 120px', gap: '16px', padding: '16px 0', borderBottom: '1px solid #E5E7EB', alignItems: 'center' }}>
                  <div style={{ fontWeight: 600, fontSize: '14px', color: '#374151' }}>{row.field}</div>
                  <div style={{ fontSize: '14px', color: '#6B7280' }}><strong>PAN:</strong> {row.pan}</div>
                  <div style={{ fontSize: '14px', color: '#6B7280' }}><strong>Aadhaar:</strong> {row.aadhaar}</div>
                  <span style={{ padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, textAlign: 'center', background: row.status === 'Matched' ? '#F0FDF4' : '#F9FAFB', color: row.status === 'Matched' ? '#16A34A' : '#9CA3AF' }}>
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Geo-Tagging */}
          {activeTab === 'geo' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '24px' }}>
                <div>
                  <KV label="Latitude"        value="20.2961° N" />
                  <KV label="Longitude"       value="85.8245° E" />
                  <KV label="Accuracy"        value="±15 meters" />
                  <KV label="Captured At"     value={`${user.submissionDate} 10:42 AM`} />
                  <KV label="Address Matched" value="Yes" />
                </div>
                <div>
                  <KV label="City"            value={user.city} />
                  <KV label="State"           value={user.state} />
                  <KV label="PIN"             value={user.pin} />
                  <KV label="Distance from KYC Address" value="0.8 km" />
                  <KV label="Geo Verification" value="Passed" />
                </div>
              </div>
              <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={20} color="#16A34A" />
                <span style={{ fontSize: '14px', color: '#15803D', fontWeight: 600 }}>Geo-tagging verification passed. Location matches KYC address.</span>
              </div>
            </div>
          )}

          {/* Browser Data */}
          {activeTab === 'browser' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              <div>
                <KV label="Browser"        value="Google Chrome 124.0" />
                <KV label="OS"             value="Windows 11" />
                <KV label="Device Type"    value="Desktop" />
                <KV label="Screen Size"    value="1920 × 1080" />
                <KV label="Language"       value="en-IN" />
              </div>
              <div>
                <KV label="IP Address"     value="103.27.12.88" />
                <KV label="ISP"            value="Reliance Jio" />
                <KV label="VPN Detected"   value="No" />
                <KV label="Session Time"   value={`${user.submissionDate} 10:35–10:48 AM`} />
                <KV label="Timezone"       value="Asia/Kolkata (IST +5:30)" />
              </div>
            </div>
          )}

          {/* Approve / Reject Buttons */}
          <div className="action-buttons">
            <button className="btn-reject" onClick={() => setModal('reject')}>
              Reject
            </button>
            <button className="btn-approve" onClick={() => setModal('approve')}>
              Approve
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
