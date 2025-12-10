import api from './api';

/**
 * Admin login
 * @param {Object} credentials - {username, password}
 * @returns {Promise} Login result with token
 */
export const adminLogin = async (credentials) => {
  try {
    const response = await api.post('/admin/login', credentials);
    
    // Store token if login successful
    if (response.data.token) {
      localStorage.setItem('adminToken', response.data.token);
    }
    
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Admin logout
 */
export const adminLogout = () => {
  localStorage.removeItem('adminToken');
};

/**
 * Check if admin is logged in
 * @returns {Boolean}
 */
export const isAdminLoggedIn = () => {
  return !!localStorage.getItem('adminToken');
};

/**
 * Get all user data (Admin only)
 * @returns {Promise} Array of user records
 */
export const getAllUsers = async () => {
  try {
    const response = await api.get('/admin/users');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all feedback (Admin only)
 * @returns {Promise} Array of feedback entries
 */
export const getAllFeedback = async () => {
  try {
    const response = await api.get('/admin/feedback');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Search users by skills (Admin only)
 * @param {Array} skills - Array of skill strings
 * @returns {Promise} Matching user records
 */
export const searchUsersBySkills = async (skills) => {
  try {
    const response = await api.post('/admin/search-skills', { skills });
    return response.data;
  } catch (error) {
    throw error;
  }
};