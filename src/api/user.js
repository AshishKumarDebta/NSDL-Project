import { API_CONFIG, ENDPOINTS } from './config';
import { encrypt, decrypt } from './crypto';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Basic ${API_CONFIG.PASS_KEY}`,
  'User-Agent': 'Web',
  'Geo-Location': btoa(JSON.stringify({ lat: 20.2961, lng: 85.8245 })),
  // Some APIs might need a session token in header or payload
  ...(token && { 'token': token }), 
});

/**
 * Fetch Dashboard Data
 */
export const fetchDashboardData = async () => {
  try {
    const response = await fetch(ENDPOINTS.DASHBOARD, {
      method: 'GET',
      headers: getHeaders(),
    });

    const data = await response.json();
    
    // Notes: Encrypted response, needs decryption using sKey.
    if (data.RequestData) {
      return decrypt(data.RequestData);
    }
    
    return data;
  } catch (error) {
    console.error('Dashboard Error:', error);
    throw error;
  }
};

/**
 * Generic function to call User Management APIs with encryption
 */
const postUserMgmt = async (endpoint, payload, token) => {
  const encryptedPayload = { RequestData: encrypt(payload) };
  
  try {
    const response = await fetch(`${API_CONFIG.USER_MGMT_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(encryptedPayload),
    });

    const data = await response.json();
    if (data.RequestData) {
      return decrypt(data.RequestData);
    }
    return data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

/**
 * Fetch User List
 */
export const fetchUserList = async (params, token) => {
  return postUserMgmt('/user/list', params, token);
};

/**
 * Fetch User Details
 */
export const fetchUserDetails = async (username, userRole, token) => {
  return postUserMgmt('/user/details', { username, userRole }, token);
};

/**
 * Status Update
 */
export const updateStatus = async (payload, token) => {
  return postUserMgmt('/user/status-update', payload, token);
};
