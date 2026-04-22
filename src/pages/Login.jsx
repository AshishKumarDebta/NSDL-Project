import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { loginApi, sendForgotPasswordOtp, verifyOtpSendTempPassword } from '../api';
import nsdlLogo from '../assets/nsdl_logo.png';

const STEPS = {
  LOGIN: 'LOGIN',
  FORGOT_PASSWORD: 'FORGOT_PASSWORD',
  VERIFY_OTP: 'VERIFY_OTP',
  SUCCESS: 'SUCCESS',
};

const Login = () => {
  const [step, setStep] = useState(STEPS.LOGIN);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await loginApi(username, password);
      if (response.success) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        const destination = location.state?.from?.pathname || '/dashboard';
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // In real scenario, might need username or mobile lookup
      await sendForgotPasswordOtp(mobileNumber || username);
      setStep(STEPS.VERIFY_OTP);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await verifyOtpSendTempPassword(mobileNumber || username, otp);
      setStep(STEPS.SUCCESS);
    } catch (err) {
      setError('Invalid OTP. Please check and try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case STEPS.FORGOT_PASSWORD:
        return (
          <div style={cardStyle}>
            <div style={logoContainerStyle}>
              <img src={nsdlLogo} alt="NSDL Payments Bank" style={logoStyle} />
            </div>
            <h2 style={titleStyle}>Forgot Password</h2>
            <p style={subtitleStyle}>
              Lost your password? No worries. Enter your Mobile Number, and we'll help you reset it.
            </p>
            <form onSubmit={handleSendOtp} style={formStyle}>
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Mobile Number</label>
                <input
                  type="text"
                  placeholder="Please enter your Mobile Number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>
              {error && <p style={errorStyle}>{error}</p>}
              <button type="submit" disabled={loading} style={buttonStyle}>
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
              <p style={footerLinkStyle}>
                Remembered Password? <span onClick={() => setStep(STEPS.LOGIN)} style={activeLinkStyle}>Log In</span>
              </p>
            </form>
          </div>
        );

      case STEPS.VERIFY_OTP:
        return (
          <div style={cardStyle}>
            <div style={logoContainerStyle}>
              <img src={nsdlLogo} alt="NSDL Payments Bank" style={logoStyle} />
            </div>
            <h2 style={titleStyle}>Phone Verification</h2>
            <p style={subtitleStyle}>
              To ensure your account security, please verify your Mobile Number by entering the OTP (One-Time Password) sent to your mobile device.
            </p>
            <form onSubmit={handleVerifyOtp} style={formStyle}>
              <div style={inputGroupStyle}>
                <label style={labelStyle}>OTP</label>
                <input
                  type="text"
                  placeholder="Please enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>
              {error && <p style={errorStyle}>{error}</p>}
              <button type="submit" disabled={loading} style={buttonStyle}>
                {loading ? 'Verifying...' : 'Verify'}
              </button>
              <p style={footerLinkStyle}>
                Remembered Password? <span onClick={() => setStep(STEPS.LOGIN)} style={activeLinkStyle}>Log In</span>
              </p>
            </form>
          </div>
        );

      case STEPS.SUCCESS:
        return (
          <div style={cardStyle}>
            <div style={logoContainerStyle}>
              <img src={nsdlLogo} alt="NSDL Payments Bank" style={logoStyle} />
            </div>
            <h2 style={titleStyle}>Verification Success!</h2>
            <p style={subtitleStyle}>
              Your mobile number has been successfully verified. You'll receive your login credentials via registered Email address. The login credentials will be shared with you in your email. So keep checking your inbox.
            </p>
            <button onClick={() => setStep(STEPS.LOGIN)} style={buttonStyle}>
              Login
            </button>
          </div>
        );

      default: // LOGIN
        return (
          <div style={cardStyle}>
            <div style={logoContainerStyle}>
              <img src={nsdlLogo} alt="NSDL Payments Bank" style={logoStyle} />
            </div>
            <h2 style={titleStyle}>Login to your Account</h2>
            <form onSubmit={handleLogin} style={formStyle}>
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Username</label>
                <input
                  type="text"
                  placeholder="Enter your Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={inputStyle}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={eyeButtonStyle}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              {error && <p style={errorStyle}>{error}</p>}
              <button type="submit" disabled={loading} style={buttonStyle}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
              <div style={optionsStyle}>
                <label style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    style={checkboxStyle}
                  />
                  Remember Me
                </label>
                <span onClick={() => setStep(STEPS.FORGOT_PASSWORD)} style={forgotPasswordStyle}>
                  Forgot Password?
                </span>
              </div>
            </form>
          </div>
        );
    }
  };

  return (
    <div style={containerStyle}>
      <div style={backgroundBlurStyle} />
      <div style={contentStyle}>
        {renderStep()}
        <div style={footerStyle}>
          <span style={footerLinkItemStyle}>Terms and Conditions</span>
          <span style={footerLinkItemStyle}>Privacy Policy</span>
          <span style={footerLinkItemStyle}>CA Privacy Notice</span>
        </div>
      </div>
    </div>
  );
};

// ─── STYLES ──────────────────────────────────────────────────────────────────

const containerStyle = {
  position: 'relative',
  height: '100vh',
  width: '100vw',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#f9f9f9',
  fontFamily: "'Inter', sans-serif",
  overflow: 'hidden',
};

const backgroundBlurStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'radial-gradient(circle at 10% 40%, rgba(139, 0, 0, 0.15) 0%, transparent 40%), radial-gradient(circle at 5% 70%, rgba(139, 0, 0, 0.1) 0%, transparent 30%)',
  zIndex: 1,
};

const contentStyle = {
  position: 'relative',
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  maxWidth: '500px',
  padding: '20px',
};

const cardStyle = {
  backgroundColor: '#fff',
  padding: '48px 40px',
  borderRadius: '12px',
  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
  width: '100%',
  textAlign: 'center',
};

const logoContainerStyle = {
  marginBottom: '40px',
};

const logoStyle = {
  height: '32px',
  width: 'auto',
};

const titleStyle = {
  fontSize: '22px',
  fontWeight: '700',
  color: '#333',
  marginBottom: '24px',
};

const subtitleStyle = {
  fontSize: '14px',
  color: '#666',
  lineHeight: '1.6',
  marginBottom: '32px',
  padding: '0 10px',
};

const formStyle = {
  width: '100%',
};

const inputGroupStyle = {
  textAlign: 'left',
  marginBottom: '20px',
};

const labelStyle = {
  display: 'block',
  fontSize: '12px',
  fontWeight: '500',
  color: '#888',
  marginBottom: '8px',
};

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  fontSize: '14px',
  border: '1px solid #e0e0e0',
  borderRadius: '6px',
  outline: 'none',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box',
};

const eyeButtonStyle = {
  position: 'absolute',
  right: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#ccc',
  padding: 0,
};

const buttonStyle = {
  width: '100%',
  padding: '14px',
  backgroundColor: '#8B0000',
  color: '#fff',
  fontSize: '15px',
  fontWeight: '600',
  borderRadius: '6px',
  marginTop: '10px',
  marginBottom: '20px',
  transition: 'background-color 0.2s',
};

const optionsStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '13px',
};

const checkboxLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: '#555',
  cursor: 'pointer',
};

const checkboxStyle = {
  width: '16px',
  height: '16px',
  cursor: 'pointer',
};

const forgotPasswordStyle = {
  color: '#8B0000',
  fontWeight: '600',
  cursor: 'pointer',
};

const footerLinkStyle = {
  fontSize: '13px',
  color: '#666',
  marginTop: '10px',
};

const activeLinkStyle = {
  color: '#8B0000',
  fontWeight: '600',
  cursor: 'pointer',
  marginLeft: '4px',
};

const errorStyle = {
  color: '#d32f2f',
  fontSize: '12px',
  marginBottom: '16px',
  textAlign: 'left',
};

const footerStyle = {
  marginTop: '100px',
  display: 'flex',
  gap: '30px',
};

const footerLinkItemStyle = {
  fontSize: '11px',
  color: '#aaa',
  cursor: 'pointer',
  fontWeight: '500',
};

export default Login;