import React, { useState } from "react";
import "../index.css";

const Input = ({ 
  label, 
  type = "text", 
  value, 
  onChange, 
  error,
  success,
  helperText,
  icon,
  iconPosition = "left",
  disabled = false,
  required = false,
  className = "",
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);
  
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Determine input type for password fields
  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label className={`input-label ${required ? 'required' : ''}`}>
          {label}
        </label>
      )}
      
      <div className={`input-container ${isFocused ? 'focused' : ''} ${error ? 'error' : ''} ${success ? 'success' : ''} ${disabled ? 'disabled' : ''}`}>
        {icon && iconPosition === "left" && (
          <span className="input-icon left-icon">
            {icon}
          </span>
        )}
        
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          className="input-field"
          {...props}
        />
        
        {type === "password" && (
          <button
            type="button"
            className="password-toggle"
            onClick={togglePasswordVisibility}
            tabIndex={-1} // Prevent tab focus on toggle button
          >
            {showPassword ? (
              <i className="fas fa-eye-slash"></i>
            ) : (
              <i className="fas fa-eye"></i>
            )}
          </button>
        )}
        
        {icon && iconPosition === "right" && type !== "password" && (
          <span className="input-icon right-icon">
            {icon}
          </span>
        )}
      </div>
      
      {(error || success || helperText) && (
        <div className={`input-message ${error ? 'error' : ''} ${success ? 'success' : ''}`}>
          {error || success || helperText}
        </div>
      )}
    </div>
  );
};

export default Input;