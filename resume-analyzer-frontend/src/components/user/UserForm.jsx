import React from 'react';
import { COUNTRY_CODES } from '../../utils/constants';
import './UserForm.css';

const UserForm = ({ formData, errors, onChange }) => {
  return (
    <div className="user-form">
      <h3 className="form-section-title">Personal Information</h3>
      
      <div className="form-group">
        <label className="form-label">
          Name <span className="required">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={onChange}
          className={`form-input ${errors.name ? 'input-error' : ''}`}
          placeholder="Enter your full name"
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">
          Email <span className="required">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          className={`form-input ${errors.email ? 'input-error' : ''}`}
          placeholder="your.email@gmail.com"
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
        <small className="form-hint">Only Gmail addresses are accepted</small>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            Country Code <span className="required">*</span>
          </label>
          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={onChange}
            className={`form-select ${errors.countryCode ? 'input-error' : ''}`}
          >
            {COUNTRY_CODES.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
          {errors.countryCode && <span className="form-error">{errors.countryCode}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            Mobile Number <span className="required">*</span>
          </label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={onChange}
            className={`form-input ${errors.mobile ? 'input-error' : ''}`}
            placeholder="1234567890"
            maxLength="10"
          />
          {errors.mobile && <span className="form-error">{errors.mobile}</span>}
          <small className="form-hint">Enter 10-digit mobile number</small>
        </div>
      </div>
    </div>
  );
};

export default UserForm;