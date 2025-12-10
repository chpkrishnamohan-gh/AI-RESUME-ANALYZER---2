import React, { useState } from 'react';
import UserForm from '../components/user/UserForm';
import ResumeUpload from '../components/user/ResumeUpload';
import AnalysisResult from '../components/user/AnalysisResult';
import CourseRecommendations from '../components/user/CourseRecommendations';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import { submitResume, getRecommendedCourses } from '../services/userService';
import { validateUserForm, isValidFile } from '../utils/validation';
import './UserPage.css';

const UserPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    countryCode: '+91'
  });
  
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [courses, setCourses] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (file) => {
    setResumeFile(file);
    if (errors.file) {
      setErrors(prev => ({
        ...prev,
        file: ''
      }));
    }
  };

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: '', message: '' });
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const validation = validateUserForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      showAlert('error', 'Please fix the errors in the form');
      return;
    }

    // Validate file
    if (!resumeFile) {
      setErrors({ file: 'Please upload your resume' });
      showAlert('error', 'Please upload your resume');
      return;
    }

    const fileValidation = isValidFile(resumeFile);
    if (!fileValidation.valid) {
      setErrors({ file: fileValidation.error });
      showAlert('error', fileValidation.error);
      return;
    }

    // Submit resume
    setLoading(true);
    setAnalysisResult(null);
    setCourses(null);

    try {
      // Create FormData
      const data = new FormData();
      data.append('resume', resumeFile);
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('mobile', formData.mobile);
      data.append('countryCode', formData.countryCode);

      // Submit for analysis
      const result = await submitResume(data);
      setAnalysisResult(result);
      showAlert('success', 'Resume analyzed successfully!');

      // Get course recommendations
      if (result.recommended_skills && result.recommended_skills.length > 0) {
        const courseData = await getRecommendedCourses(result.recommended_skills);
        setCourses(courseData);
      }

    } catch (error) {
      console.error('Error:', error);
      showAlert('error', error.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-page">
      <h2 className="page-title">📄 Resume Analysis</h2>
      <p className="page-description">
        Upload your resume and get AI-powered insights, skill recommendations, and personalized course suggestions.
      </p>

      {alert.show && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}

      {!analysisResult ? (
        <form onSubmit={handleSubmit} className="user-form-container">
          <UserForm
            formData={formData}
            errors={errors}
            onChange={handleInputChange}
          />
          
          <ResumeUpload
            onFileChange={handleFileChange}
            error={errors.file}
          />

          <div className="form-actions">
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              disabled={loading}
            >
              Submit & Analyze
            </Button>
          </div>

          {loading && (
            <Loader message="Analyzing your resume... This may take a moment." />
          )}
        </form>
      ) : (
        <div className="results-container">
          <AnalysisResult data={analysisResult} />
          {courses && <CourseRecommendations courses={courses} />}
          
          <div className="form-actions">
            <Button
              variant="secondary"
              onClick={() => {
                setAnalysisResult(null);
                setCourses(null);
                setResumeFile(null);
                setFormData({
                  name: '',
                  email: '',
                  mobile: '',
                  countryCode: '+91'
                });
              }}
            >
              Analyze Another Resume
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserPage;