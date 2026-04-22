import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Functionalities = () => {
  const navigate = useNavigate();

  const selectedFeatures = ['Account Opening', 'BBPS', 'MATM', 'UPI', 'POS'];
  const notSelectedFeatures = ['DMT', 'AePS', 'Card'];

  return (
    <div style={containerStyle}>
      {/* Breadcrumbs */}
      <div style={breadcrumbStyle}>
        Bank User Management / User List Report / <span style={{ color: '#333', fontWeight: '500' }}>Functionalities</span>
      </div>

      {/* Title */}
      <h2 style={pageTitleStyle}>
        <ArrowLeft 
          style={{ cursor: 'pointer', marginRight: '12px' }} 
          onClick={() => navigate('/users/list')} 
          size={20}
        />
        Functionalities
      </h2>

      <div style={cardStyle}>
        {/* Selected Features */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>Selected Features</h3>
          <div style={featuresGridStyle}>
            {selectedFeatures.map(f => (
              <div key={f} style={featureItemStyle}>{f}</div>
            ))}
          </div>
        </div>

        {/* Not Selected Features */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>Not Selected Features</h3>
          <div style={featuresGridStyle}>
            {notSelectedFeatures.map(f => (
              <div key={f} style={featureItemStyle}>{f}</div>
            ))}
          </div>
        </div>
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
  display: 'flex',
  alignItems: 'center',
  fontSize: '24px',
  fontWeight: '700',
  color: '#333',
  marginBottom: '24px',
};

const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '12px',
  padding: '40px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  border: '1px solid #F0F0F0',
};

const sectionStyle = {
  marginBottom: '40px',
};

const sectionTitleStyle = {
  fontSize: '14px',
  fontWeight: '600',
  color: '#718096',
  marginBottom: '24px',
};

const featuresGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '40px 20px',
  borderBottom: '1px solid #F0F0F0',
  paddingBottom: '40px',
};

const featureItemStyle = {
  fontSize: '16px',
  fontWeight: '600',
  color: '#333',
  textAlign: 'center',
};

export default Functionalities;
