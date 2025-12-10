import api from './api';

/**
 * Submit resume for analysis
 * @param {FormData} formData - Contains resume file and user info
 * @returns {Promise} Analysis results
 */
export const submitResume = async (formData) => {
  try {
    const response = await api.post('/resume/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get recommended courses for skills
 * @param {Array} skills - Array of skill strings
 * @returns {Promise} Course recommendations
 */
export const getRecommendedCourses = async (skills) => {
  try {
    const response = await api.post('/resume/recommend-courses', { skills });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get user's location data
 * @returns {Promise} Location information
 */
export const getUserLocation = async () => {
  try {
    const response = await api.get('/user/location');
    return response.data;
  } catch (error) {
    console.warn('Could not fetch location:', error);
    return null;
  }
};