import React from 'react';

const Dashboard = () => {
  return (
    <div style={{ height: 'calc(100vh - 150px)', display: 'flex', flexDirection: 'column' }}>
      <h2 className="page-title" style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Dashboard</h2>
      
      <div className="dashboard-empty" style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        marginTop: '-40px' 
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
          Welcome to NSDL
        </h2>
        <p style={{ fontSize: '14px', color: '#6B7280', letterSpacing: '0.5px' }}>
          Banking made easy &bull; JUST IN A JIFFY &bull;
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
