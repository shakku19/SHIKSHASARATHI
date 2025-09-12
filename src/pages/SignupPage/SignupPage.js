import React, { useState, useRef } from 'react';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';
import BrandHeader from '../../components/BrandHeader/BrandHeader';
import SignupForm from '../../components/SignupForm/SignupForm';
import { registerUser } from '../../services/api';
import './SignupPage.css';

const SignupPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const toast = useRef(null);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) {
      toast.current.show({
        severity: 'warn',
        summary: 'Validation',
        detail: 'Please fix the highlighted errors',
        life: 3000,
      });
      return;
    }

    setLoading(true);

    const newUser = { username, email, password };
    const result = await registerUser(newUser);

    if (result.success) {
      toast.current.show({
        severity: 'success',
        summary: 'Signup Successful',
        detail: result.message || 'Redirecting...',
        life: 2000,
      });

      // Redirect to login page after delay
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } else {
      toast.current.show({
        severity: 'error',
        summary: 'Signup Failed',
        detail: result.message,
        life: 3000,
      });
    }

    setLoading(false);
  };

  return (
    <div className="signup-container">
      <Toast ref={toast} position="top-right" />

      <div className="signup-background"></div>
      <div className="signup-content">
        <BrandHeader />
        <div className="signup-card">
          <h2>Create Account</h2>
          <p className="signup-subtitle">Join us today!</p>

          <SignupForm
            username={username}
            setUsername={setUsername}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            errors={errors}
            onSubmit={handleSignup}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
