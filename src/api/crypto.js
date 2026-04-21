import CryptoJS from 'crypto-js';
import { API_CONFIG } from './config';

/**
 * Encrypts a payload using AES-256-CBC with the provided sKey.
 * @param {Object|string} payload - The data to encrypt.
 * @returns {string} - The encrypted string.
 */
export const encrypt = (payload) => {
  const data = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const key = CryptoJS.enc.Base64.parse(API_CONFIG.SKEY);
  
  // Assuming zero IV as it's not provided in the spec.
  // Many IServeU APIs use AES/ECB/PKCS5Padding or AES/CBC/PKCS5Padding with zero IV.
  const iv = CryptoJS.enc.Hex.parse('00000000000000000000000000000000');

  const encrypted = CryptoJS.AES.encrypt(data, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return encrypted.toString();
};

/**
 * Decrypts a string using AES-256-CBC with the provided sKey.
 * @param {string} encryptedStr - The encrypted string to decrypt.
 * @returns {Object|string} - The decrypted payload.
 */
export const decrypt = (encryptedStr) => {
  const key = CryptoJS.enc.Base64.parse(API_CONFIG.SKEY);
  const iv = CryptoJS.enc.Hex.parse('00000000000000000000000000000000');

  const decrypted = CryptoJS.AES.decrypt(encryptedStr, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
  try {
    return JSON.parse(decryptedText);
  } catch (e) {
    return decryptedText;
  }
};
