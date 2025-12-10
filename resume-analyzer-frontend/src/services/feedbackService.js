import api from './api';

/**
 * Submit user feedback
 * @param {Object} feedbackData - Feedback form data
 * @returns {Promise} Submission result
 */
export const submitFeedback = async (feedbackData) => {
  try {
    const response = await api.post('/feedback/submit', feedbackData);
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