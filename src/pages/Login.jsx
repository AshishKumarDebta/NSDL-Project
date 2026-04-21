import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { loginApi } from '../api';
import nsdlLogo from '../assets/nsdl_logo.png';

const Login = () => {
  const [username, setUsername] = useState('ops_maker');
  const [password, setPassword] = useState('.........');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await loginApi(username, password) ;
      if (response.success) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        const destination = location.state?.from?.pathname || '/dashboard';
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',           // ✅ Fixed: use 100vh not minHeight so it doesn't overflow
        backgroundColor: '#ffffff',
        fontFamily: "'Inter', Arial, sans-serif",
        margin: 0,
        padding: 0,
        overflow: 'hidden',
      }}
    >
      {/* ───── LEFT COLUMN ───── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '28px 32px',    // ✅ Fixed: reduced padding so box is bigger
        }}
      >
        {/* Logo at top-left */}
        <div style={{ marginBottom: '24px', flexShrink: 0 }}>
          <img
            src={nsdlLogo}
            alt="NSDL Payments Bank"
            style={{ height: '38px', width: 'auto' }}
          />
        </div>

        {/* ✅ Fixed: flex:1 so grey box fills ALL remaining height; removed maxWidth & aspectRatio */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#f0f0f0',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',         // ✅ Fixed: full width, no maxWidth cap
          }}
        >
          {/* Watermark SVG — scaled to container */}
          <svg
            viewBox="0 0 100 100"
            style={{
              width: '55%',        // ✅ Fixed: percentage so it scales with box
              height: '55%',
              opacity: 0.12,
            }}
          >
            <path
              d="M 50,22 C 34.5,22 22,34.5 22,50 C 22,65.5 34.5,78 50,78"
              fill="none"
              stroke="#000"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path d="M 50,22 L 66,22 L 50,38 Z" fill="#000" />
            <path
              d="M 50,78 C 65.5,78 78,65.5 78,50 C 78,34.5 65.5,22 50,22"
              fill="none"
              stroke="#000"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path d="M 50,78 L 34,78 L 50,62 Z" fill="#000" />
          </svg>
        </div>
      </div>

      {/* ───── RIGHT COLUMN ───── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px',
        }}
      >
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <h1
            style={{
              fontSize: '34px',
              fontWeight: '700',
              margin: '0 0 8px 0',
              color: '#111',
              letterSpacing: '-0.5px',
            }}
          >
            Welcome Back!
          </h1>
          <p style={{ fontSize: '14px', color: '#666', margin: '0 0 32px 0' }}>
            Please enter your details
          </p>

          {error && (
            <div style={{ color: 'red', fontSize: '13px', marginBottom: '14px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>

            {/* Username */}
            <div style={{ position: 'relative', marginBottom: '24px' }}>
              <label
                style={{
                  position: 'absolute',
                  top: '-9px',
                  left: '12px',
                  backgroundColor: '#fff',
                  padding: '0 4px',
                  fontSize: '11px',
                  color: '#888',
                  zIndex: 1,
                }}
              >
                Username *
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  fontSize: '15px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  backgroundColor: username ? '#eef3ff' : '#fff',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Password */}
            <div style={{ position: 'relative', marginBottom: '16px' }}>
              <label
                style={{
                  position: 'absolute',
                  top: '-9px',
                  left: '12px',
                  backgroundColor: '#fff',
                  padding: '0 4px',
                  fontSize: '11px',
                  color: '#888',
                  zIndex: 1,
                }}
              >
                Password *
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '13px 44px 13px 16px',
                  fontSize: '15px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  backgroundColor: password ? '#eef3ff' : '#fff',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#888',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 0,
                }}
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>

            {/* Remember me + Forgot Password */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '28px',
                fontSize: '13px',
              }}
            >
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#444' }}>
                <input
                  type="checkbox"
                  style={{ marginRight: '8px', width: '15px', height: '15px' }}
                />
                Remember me
              </label>
              <a href="#" style={{ color: '#444', textDecoration: 'none', fontWeight: '500' }}>
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px',
                backgroundColor: '#8B0000',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'background-color 0.2s',
                letterSpacing: '0.3px',
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#700000')}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#8B0000')}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;