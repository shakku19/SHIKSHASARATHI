import React, { useState, useRef } from 'react';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';
import BrandHeader from '../../components/BrandHeader/BrandHeader';
import LoginForm from '../../components/LoginForm/LoginForm';
import './LoginPage.css';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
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
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = () => {
        if (!validateForm()) {
            toast.current.show({
                severity: 'warn',
                summary: 'Validation',
                detail: 'Please fix the highlighted errors',
                life: 3000,
            });
            return;
        }

        // 👉 Bypass API, directly navigate
        toast.current.show({
            severity: 'success',
            summary: 'Login Successful',
            detail: 'Redirecting...',
            life: 1500,
        });

        setTimeout(() => {
            navigate('/CareerLanding');
        }, 1500);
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
                        loading={false} // no loading needed now
                    />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
