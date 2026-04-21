import { API_CONFIG, ENDPOINTS } from './config';
import { encrypt, decrypt } from './crypto';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Basic ${API_CONFIG.PASS_KEY}`,
  'User-Agent': 'Web',
  'Geo-Location': btoa(JSON.stringify({ lat: 20.2961, lng: 85.8245 })), // Default location (Bhubaneswar)
});

/**
 * Login API
 * @param {string} username 
 * @param {string} password 
 */
export const loginApi = async (username, password) => {
  const payload = {
    grant_type: 'password',
    username: username,
    password: password,
  };

  const encryptedData = encrypt(payload);

  try {
    const response = await fetch(ENDPOINTS.LOGIN, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ RequestData: encryptedData }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    // Response might be encrypted or plain
    // The doc says "Encrypted Payload" for request, but doesn't explicitly say response is encrypted for login.
    // However, 3.2 Dashboard Data says "Encrypted response, needs decryption".
    // We'll check if the response has RequestData or is just plain.
    
    let result = data;
    if (data.RequestData) {
      result = decrypt(data.RequestData);
    }

    return result;
  } catch (error) {
    console.error('Login Error:', error);
    throw error;
  }
};

/**
 * Send Forgot Password OTP
 */
export const sendForgotPasswordOtp = async (username) => {
  try {
    const response = await fetch(ENDPOINTS.FORGOT_PASSWORD_OTP(username), {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({}),
    });
    return await response.json();
  } catch (error) {
    console.error('Forgot Password OTP Error:', error);
    throw error;
  }
};

/**
 * Verify OTP and Send Temp Password
 */
export const verifyOtpSendTempPassword = async (username, otp) => {
  const payload = { userName: username, otp: otp };
  try {
    const response = await fetch(ENDPOINTS.VERIFY_OTP_TEMP_PASSWORD, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    return await response.json();
  } catch (error) {
    console.error('Verify OTP Error:', error);
    throw error;
  }
};

/**
 * Send First Login OTP
 */
export const sendFirstLoginOtp = async (username, mobileNumber) => {
  const payload = { userName: username, mobileNumber: mobileNumber };
  try {
    const response = await fetch(ENDPOINTS.FIRST_LOGIN_OTP, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    return await response.json();
  } catch (error) {
    console.error('First Login OTP Error:', error);
    throw error;
  }
};

/**
 * Change Password on First Login
 */
export const changePasswordFirstLogin = async (username, otp, password, confirmPassword) => {
  const payload = {
    userName: username,
    otp: otp,
    password: password,
    confirmPassword: confirmPassword,
  };
  try {
    const response = await fetch(ENDPOINTS.CHANGE_PASSWORD_FIRST_LOGIN, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    return await response.json();
  } catch (error) {
    console.error('Change Password Error:', error);
    throw error;
  }
};

/**
 * Logout
 */
export const logoutApi = async () => {
  try {
    const response = await fetch(ENDPOINTS.LOGOUT, {
      method: 'POST',
      headers: getHeaders(),
    });
    return await response.json();
  } catch (error) {
    console.error('Logout Error:', error);
    throw error;
  }
};
