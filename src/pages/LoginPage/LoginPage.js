import React, { useState, useRef } from 'react';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';
import BrandHeader from '../../components/BrandHeader/BrandHeader';
import LoginForm from '../../components/LoginForm/LoginForm';
import { loginUser } from '../../services/api';
import './LoginPage.css';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const toast = useRef(null);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!username.trim()) {
            newErrors.username = 'Username is required';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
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

        const credentials = { username, password };
        const result = await loginUser(credentials);

        if (result.success) {
            toast.current.show({
                severity: 'success',
                summary: 'Login Successful',
                detail: result.message || 'Redirecting...',
                life: 2000,
            });

            // Redirect to dashboard after delay
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        } else {
            toast.current.show({
                severity: 'error',
                summary: 'Login Failed',
                detail: result.message,
                life: 3000,
            });
        }

        setLoading(false);
    };

    return (
        <div className="login-container">
            <Toast ref={toast} position="top-right" />

            <div className="login-background"></div>

            <div className="login-content">
                <BrandHeader />

                <div className="login-card">
                    <h2>Welcome Back</h2>
                    <p className="login-subtitle">Please sign in to continue</p>

                    <LoginForm
                        username={username}
                        setUsername={setUsername}
                        password={password}
                        setPassword={setPassword}
                        errors={errors}
                        onSubmit={handleLogin}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
