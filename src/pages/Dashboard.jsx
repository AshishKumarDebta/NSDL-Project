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
        marginTop: '-40px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#333', marginBottom: '12px' }}>
          Welcome to NSDL
        </h2>
        <p style={{ fontSize: '15px', color: '#666', letterSpacing: '0.2px' }}>
          Banking made easy - JUST IN A JIFFY
        </p>
      </div>

    </div>
  );
};

export default Dashboard;
