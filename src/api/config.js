export const API_CONFIG = {
  // Authentication & Core
  AUTH_BASE_URL: 'https://services-encr.iserveu.online/dev/nsdlab-internal',
  
  // Base URLs from User Management Doc
  BASE_URL_CHECKER: 'https://apidev-sdk.iserveu.online/NSDL',
  BASE_URL_MAKER: 'https://apidev.iserveu.online/NSDL',
  FEATURE_HOST: 'https://isunewinternal.iserveu.online/NSDL',
  PINCODE_HOST: 'https://services-v2.iserveu.online/isu',
  FILE_UPLOAD_HOST: 'https://api-preprod.txninfra.com/storage/isu/bucket/api/v1/isu-internal/nsdlab_user-onboarding_stag/upload',
  
  IMAGE_BASE_URL: 'https://bankpratinidhi.nsdlbank.co.in/',
  SECRET_KEY: 'a6T8tOCYiSzDTrcqPvCbJfy0wSQOVcfaevH0gtwCtoU=', // same as SKEY
  PASS_KEY: 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA',
};

// Map SKEY to SECRET_KEY for backward compatibility if needed in crypto.js
API_CONFIG.SKEY = API_CONFIG.SECRET_KEY;

export const ENDPOINTS = {
  // Auth
  LOGIN: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/user/login`,
  LOGOUT: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/logout`,
  FORGOT_PASSWORD_OTP: (username) => `${API_CONFIG.AUTH_BASE_URL}/user-authorization/user/forgot-password/send-otp?userName=${username}`,
  VERIFY_OTP_TEMP_PASSWORD: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/user/forgot-password/verify-otp`,
  FIRST_LOGIN_OTP: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/user/first-login/send-otp`,
  CHANGE_PASSWORD_FIRST_LOGIN: `${API_CONFIG.AUTH_BASE_URL}/user-authorization/user/first-login/change-password`,
  
  // Dashboard
  DASHBOARD: `${API_CONFIG.AUTH_BASE_URL}/user-mgmt/user/dashboard`,
  
  // User Management - Checker
  FETCH_USER_LIST_CHECKER: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/fetch-user-list`,
  FETCH_USER_DETAILS_CHECKER: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/fetch-user-details`,
  CBC_STATUS_UPDATE: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/cbc-status-update`,
  CBC_MAKER_STATUS_UPDATE: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/cbc-maker-status-update`,
  AGENT_STATUS_UPDATE: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/agent-status-update`,
  ACTIVE_STATUS_APPROVE_REJECT: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/update-active-status`,
  PRODUCT_FEATURE_APPROVE_REJECT: `${API_CONFIG.BASE_URL_CHECKER}/user_onboarding_report/update-product-features`,
  
  // User Management - Maker
  FETCH_USER_LIST_MAKER: `${API_CONFIG.BASE_URL_MAKER}/user_onboarding/fetch-user-list`,
  FETCH_USER_DETAILS_MAKER: `${API_CONFIG.BASE_URL_MAKER}/user_onboarding/fetch-user-details`,
  CHANGE_ACTIVE_STATUS_REQUEST: `${API_CONFIG.BASE_URL_MAKER}/user_onboarding/change-active-status`,
  FEATURE_UPDATE_REQUEST: `${API_CONFIG.BASE_URL_MAKER}/user_onboarding/update-features-request`,
  CBC_ONBOARD_UPDATE: `${API_CONFIG.BASE_URL_MAKER}/user-onboarding/cbc-onboard`,
  BLACKLIST_DATA_CHECK: `${API_CONFIG.BASE_URL_MAKER}/user-onboarding/black-list-db/fetch-details`,
  DUPLICATE_CHECK: `${API_CONFIG.BASE_URL_MAKER}/user-onboarding/check-duplicacy`,
  
  // Direct / Others
  DISPLAY_ALL_FEATURES: `${API_CONFIG.FEATURE_HOST}/internal_feature/display_all`,
  UPLOAD_FILE: API_CONFIG.FILE_UPLOAD_HOST,
  GET_STATE_BY_PINCODE: `${API_CONFIG.PINCODE_HOST}/pincode/getCityStateDistrictAndroid`,
};
