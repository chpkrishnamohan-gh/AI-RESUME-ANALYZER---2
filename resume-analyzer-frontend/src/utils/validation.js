import { VALIDATION_PATTERNS } from './constants';

/**
 * Validate email address (Gmail only)
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  return VALIDATION_PATTERNS.EMAIL.test(email);
};

/**
 * Validate phone number (10 digits)
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;
  const cleanPhone = phone.replace(/\s/g, '');
  return VALIDATION_PATTERNS.PHONE.test(cleanPhone);
};

/**
 * Validate file upload
 */
export const isValidFile = (file, maxSize = 5 * 1024 * 1024) => {
  if (!file) {
    return { valid: false, error: "No file selected" };
  }

  if (file.type !== "application/pdf") {
    return { valid: false, error: "Only PDF files are allowed" };
  }

  if (file.size > maxSize) {
    return { valid: false, error: `File size must be less than ${maxSize / (1024 * 1024)}MB` };
  }

  return { valid: true, error: null };
};

/**
 * Check if all required fields are filled
 */
export const validateRequiredFields = (fields) => {
  const errors = {};
  
  Object.keys(fields).forEach(key => {
    if (!fields[key] || fields[key].toString().trim() === '') {
      errors[key] = `${key} is required`;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate user form data
 */
export const validateUserForm = (formData) => {
  const errors = {};

  if (!formData.name || formData.name.trim() === '') {
    errors.name = "Name is required";
  }

  if (!formData.email) {
    errors.email = "Email is required";
  } else if (!isValidEmail(formData.email)) {
    errors.email = "Please enter a valid Gmail address";
  }

  if (!formData.mobile) {
    errors.mobile = "Mobile number is required";
  } else if (!isValidPhone(formData.mobile)) {
    errors.mobile = "Please enter a valid 10-digit mobile number";
  }

  if (!formData.countryCode) {
    errors.countryCode = "Please select a country code";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate feedback form
 */
export const validateFeedbackForm = (formData) => {
  const errors = {};

  if (!formData.name || formData.name.trim() === '') {
    errors.name = "Name is required";
  }

  if (!formData.email) {
    errors.email = "Email is required";
  } else if (!isValidEmail(formData.email)) {
    errors.email = "Please enter a valid Gmail address";
  }

  if (!formData.rating) {
    errors.rating = "Please provide a rating";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};