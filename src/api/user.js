import { API_CONFIG, ENDPOINTS } from './config';
import { encrypt, decrypt } from './crypto';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Basic ${API_CONFIG.PASS_KEY}`,
  'User-Agent': 'Web',
  'Geo-Location': btoa(JSON.stringify({ lat: 20.2961, lng: 85.8245 })),
  ...(token && { 'token': token }), 
});

/**
 * Generic POST request with encryption
 */
const postEncrypted = async (url, payload, token) => {
  const encryptedPayload = { RequestData: encrypt(payload) };
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(encryptedPayload),
    });

    const data = await response.json();
    if (data.ResponseData && typeof data.ResponseData === 'string') {
      return decrypt(data.ResponseData);
    }
    return data;
  } catch (error) {
    console.error(`API Error at ${url}:`, error);
    throw error;
  }
};

/**
 * Generic PATCH request with encryption
 */
const patchEncrypted = async (url, payload, token) => {
  const encryptedPayload = { RequestData: encrypt(payload) };
  
  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: getHeaders(token),
      body: JSON.stringify(encryptedPayload),
    });

    const data = await response.json();
    if (data.ResponseData && typeof data.ResponseData === 'string') {
      return decrypt(data.ResponseData);
    }
    return data;
  } catch (error) {
    console.error(`API Error at ${url}:`, error);
    throw error;
  }
};

// ─── CHECKER APIs ──────────────────────────────────────────────────────────

/**
 * 1. Fetch User List (Checker)
 */
export const fetchUserListChecker = async (params, token) => {
  return postEncrypted(ENDPOINTS.FETCH_USER_LIST_CHECKER, params, token);
};

/**
 * 2. Fetch User Details (Checker)
 */
export const fetchUserDetailsChecker = async (username, userRole, token) => {
  return postEncrypted(ENDPOINTS.FETCH_USER_DETAILS_CHECKER, { username, userRole }, token);
};

/**
 * 3. CBC Status Update
 */
export const updateStatusCBC = async (payload, token) => {
  return postEncrypted(ENDPOINTS.CBC_STATUS_UPDATE, payload, token);
};

/**
 * 4. CBC Maker Status Update
 */
export const updateStatusCBCMaker = async (payload, token) => {
  return postEncrypted(ENDPOINTS.CBC_MAKER_STATUS_UPDATE, payload, token);
};

/**
 * 5. Agent Status Update
 */
export const updateStatusAgent = async (payload, token) => {
  return postEncrypted(ENDPOINTS.AGENT_STATUS_UPDATE, payload, token);
};

/**
 * 6. Active Status Approve/Reject
 */
export const updateActiveStatus = async (payload, token) => {
  return patchEncrypted(ENDPOINTS.ACTIVE_STATUS_APPROVE_REJECT, payload, token);
};

/**
 * 7. Product Feature Approve/Reject
 */
export const updateProductFeature = async (payload, token) => {
  return patchEncrypted(ENDPOINTS.PRODUCT_FEATURE_APPROVE_REJECT, payload, token);
};

// ─── MAKER APIs ────────────────────────────────────────────────────────────

/**
 * 8. Fetch User List (Maker)
 */
export const fetchUserListMaker = async (params, token) => {
  return postEncrypted(ENDPOINTS.FETCH_USER_LIST_MAKER, params, token);
};

/**
 * 9. Fetch User Details (Maker)
 */
export const fetchUserDetailsMaker = async (username, userRole, token) => {
  return postEncrypted(ENDPOINTS.FETCH_USER_DETAILS_MAKER, { username, userRole }, token);
};

/**
 * 10. Change Active Status Request
 */
export const statusUpdateRequest = async (payload, token) => {
  return patchEncrypted(ENDPOINTS.CHANGE_ACTIVE_STATUS_REQUEST, payload, token);
};

/**
 * 11. Feature Update Request
 */
export const updateFeaturesRequest = async (payload, token) => {
  return postEncrypted(ENDPOINTS.FEATURE_UPDATE_REQUEST, payload, token);
};

/**
 * 14. CBC Onboard / Update
 */
export const cbcOnboard = async (payload, token) => {
  return postEncrypted(ENDPOINTS.CBC_ONBOARD_UPDATE, payload, token);
};

/**
 * 15. Blacklist Data Check
 */
export const fetchBlacklistDetails = async (dataValue, token) => {
  return postEncrypted(ENDPOINTS.BLACKLIST_DATA_CHECK, { data: dataValue }, token);
};

/**
 * 16. Duplicate Check
 */
export const checkDuplicacy = async (payload, token) => {
  return postEncrypted(ENDPOINTS.DUPLICATE_CHECK, payload, token);
};

// ─── DIRECT / MISC APIs ────────────────────────────────────────────────────

/**
 * 12. Display All Features
 */
export const displayAllFeatures = async (userName, token) => {
  return postEncrypted(ENDPOINTS.DISPLAY_ALL_FEATURES, { userName }, token);
};

/**
 * 13. Upload PDF / File
 * Multipart/form-data - NOT encrypted
 */
export const uploadFile = async (file, username) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('orgname', 'nsdlab_user-onboarding_prod');
  formData.append('username', username);

  try {
    const response = await fetch(ENDPOINTS.UPLOAD_FILE, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${API_CONFIG.PASS_KEY}`,
        'User-Agent': 'Web',
      },
      body: formData,
    });
    return await response.json();
  } catch (error) {
    console.error('File Upload Error:', error);
    throw error;
  }
};

/**
 * 17. Get City / State / District by Pincode
 * Plain JSON - NOT encrypted
 */
export const getStateByPincode = async (pincode) => {
  try {
    const response = await fetch(ENDPOINTS.GET_STATE_BY_PINCODE, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ pin: pincode }),
    });
    return await response.json();
  } catch (error) {
    console.error('Pincode API Error:', error);
    throw error;
  }
};

// ─── DASHBOARD (Legacy/Extra) ──────────────────────────────────────────────

export const fetchDashboardData = async () => {
  try {
    const response = await fetch(ENDPOINTS.DASHBOARD, {
      method: 'GET',
      headers: getHeaders(),
    });
    const data = await response.json();
    if (data.ResponseData) {
      return decrypt(data.ResponseData);
    }
    return data;
  } catch (error) {
    console.error('Dashboard Error:', error);
    throw error;
  }
};
