export const API_CONFIG = {
  AUTH_BASE_URL: 'https://services-encr.iserveu.online/dev/nsdlab-internal',
  USER_MGMT_BASE_URL: 'https://services.iserveu.online/dev/nsdlab-internal/user-mgmt',
  IMAGE_BASE_URL: 'https://bankpratinidhi.nsdlbank.co.in/',
  SKEY: 'a6T8tOCYiSzDTrcqPvCbJfy0wSQOVcfaevH0gtwCtoU=',
  PASS_KEY: 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA',
};

export const ENDPOINTS = {
  LOGIN: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/user/login`,
  LOGOUT: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/logout`,
  DASHBOARD: `${API_CONFIG.AUTH_BASE_URL}/user-mgmt/user/dashboard`,
  FORGOT_PASSWORD_OTP: (username) => `${API_CONFIG.USER_MGMT_BASE_URL}/utility/send-forgot-password-otp?userName=${username}`,
  VERIFY_OTP_TEMP_PASSWORD: `${API_CONFIG.USER_MGMT_BASE_URL}/verify-otp-send-temporary-password`,
  FIRST_LOGIN_OTP: `${API_CONFIG.USER_MGMT_BASE_URL}/send-first-login-otp`,
  CHANGE_PASSWORD_FIRST_LOGIN: `${API_CONFIG.USER_MGMT_BASE_URL}/change-password-on-first-login-with-otp`,
};
