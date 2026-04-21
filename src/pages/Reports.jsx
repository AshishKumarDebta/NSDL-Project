import React, { useState } from 'react';
import { Download, FileText, CheckCircle, Clock } from 'lucide-react';

const REPORT_TYPES = [
  'DMT Report',
  'AEPS Report',
  'Commission Report',
  'Cashout Report',
  'Wallet Report',
  'Account Opening Report',
  'Onboarding Report',
];

const RECENT_WORKFLOWS = [
  { id: 'NSDL_Report_Query_V1_8921', type: 'DMT Report',          date: '20/04/2026 09:30 AM', status: 'COMPLETED' },
  { id: 'NSDL_Report_Query_V1_8922', type: 'Onboarding Report',   date: '20/04/2026 10:15 AM', status: 'ACTIVE' },
  { id: 'NSDL_Report_Query_V1_8920', type: 'Wallet Report',       date: '19/04/2026 04:45 PM', status: 'COMPLETED' },
  { id: 'NSDL_Report_Query_V1_8919', type: 'Commission Report',   date: '19/04/2026 02:10 PM', status: 'COMPLETED' },
  { id: 'NSDL_Report_Query_V1_8918', type: 'AEPS Report',         date: '18/04/2026 11:00 AM', status: 'ACTIVE' },
];

const Reports = () => {
  const [reportType, setReportType] = useState('DMT Report');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');

  const handleDownload = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!startDate || !endDate) {
      setError('Please select both Start Date and End Date.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('Start Date cannot be after End Date.');
      return;
    }

    setDownloading(true);
    // Simulate async report generation
    setTimeout(() => {
      setDownloading(false);
      setSuccessMsg(`"${reportType}" from ${startDate} to ${endDate} is ready. Download started.`);

      // Simulate a CSV download
      const csv = `Report Type,Start Date,End Date\n${reportType},${startDate},${endDate}\n`;
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${reportType.replace(/ /g, '_')}_${startDate}_${endDate}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }, 1500);
  };

  return (
    <div>
      <div className="breadcrumb">
        <span className="active">Reports &amp; Analytics</span>
      </div>

      <h2 className="page-title">Reports &amp; Analytics</h2>

      {/* Generate Report Card */}
      <div style={{
        background: 'white', borderRadius: '12px', border: '1px solid #E5E7EB',
        padding: '28px 32px', marginBottom: '28px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1F2937', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FileText size={18} color="#D32F2F" />
          Generate Report
        </h3>

        <form onSubmit={handleDownload}>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            {/* Report Type */}
            <div style={{ flex: '1', minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
                Report Type
              </label>
              <select
                className="input-field"
                value={reportType}
                onChange={e => setReportType(e.target.value)}
                style={{ cursor: 'pointer' }}
              >
                {REPORT_TYPES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            {/* Start Date */}
            <div style={{ flex: '1', minWidth: '160px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
                Start Date
              </label>
              <input
                type="date"
                className="input-field"
                value={startDate}
                onChange={e => { setStartDate(e.target.value); setError(''); setSuccessMsg(''); }}
              />
            </div>

            {/* End Date */}
            <div style={{ flex: '1', minWidth: '160px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
                End Date
              </label>
              <input
                type="date"
                className="input-field"
                value={endDate}
                onChange={e => { setEndDate(e.target.value); setError(''); setSuccessMsg(''); }}
              />
            </div>

            {/* Download Button */}
            <div>
              <button
                type="submit"
                disabled={downloading}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '12px 24px', borderRadius: '8px',
                  background: downloading ? '#9CA3AF' : '#D32F2F',
                  color: 'white', border: 'none', fontWeight: 600,
                  fontSize: '14px', cursor: downloading ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'background 0.2s',
                  boxShadow: '0 2px 8px rgba(211,47,47,0.25)',
                  whiteSpace: 'nowrap',
                }}
              >
                {downloading ? (
                  <>
                    <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
                    Generating…
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Download
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Feedback messages */}
          {error && (
            <div style={{ marginTop: '16px', padding: '12px 16px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', color: '#DC2626', fontSize: '13px', fontWeight: 500 }}>
              {error}
            </div>
          )}
          {successMsg && (
            <div style={{ marginTop: '16px', padding: '12px 16px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px', color: '#16A34A', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle size={16} />
              {successMsg}
            </div>
          )}
        </form>
      </div>

      {/* Recent Workflows Table */}
      <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ padding: '20px 28px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Clock size={18} color="#D32F2F" />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1F2937' }}>Recent Report Workflows</h3>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Process ID</th>
              <th>Report Type</th>
              <th>Generated On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_WORKFLOWS.map(w => (
              <tr key={w.id}>
                <td style={{ fontFamily: 'monospace', fontSize: '13px', color: '#6B7280' }}>{w.id}</td>
                <td style={{ fontWeight: 600 }}>{w.type}</td>
                <td>{w.date}</td>
                <td>
                  <span style={{
                    padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 700,
                    background: w.status === 'COMPLETED' ? '#F0FDF4' : '#FFFBEB',
                    color: w.status === 'COMPLETED' ? '#16A34A' : '#D97706',
                  }}>
                    {w.status}
                  </span>
                </td>
                <td>
                  {w.status === 'COMPLETED' ? (
                    <button
                      onClick={() => {
                        const csv = `Process ID,Report Type,Date\n${w.id},${w.type},${w.date}\n`;
                        const blob = new Blob([csv], { type: 'text/csv' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${w.id}.csv`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        color: '#D32F2F', fontWeight: 600, fontSize: '13px',
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                      }}
                    >
                      <Download size={14} /> Download
                    </button>
                  ) : (
                    <span style={{ color: '#D97706', fontSize: '13px', fontWeight: 500 }}>Processing…</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
