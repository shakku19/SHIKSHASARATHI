import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Link } from 'react-router-dom';
import './LoginForm.css';

const LoginForm = ({ 
  username, 
  setUsername, 
  password, 
  setPassword, 
  errors, 
  onSubmit, 
  loading 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <div className="input-group">
        <label htmlFor="username">Username</label>
        <InputText
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
          className={errors.username ? 'p-invalid' : ''}
        />
        {errors.username && <small className="p-error">{errors.username}</small>}
      </div>
      
      <div className="input-group">
        <label htmlFor="password">Password</label>
        <InputText
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className={errors.password ? 'p-invalid' : ''}
        />
        {errors.password && <small className="p-error">{errors.password}</small>}
      </div>
      
      <Button 
        type="submit" 
        label="Sign In" 
        className="signin-btn" 
        icon="pi pi-sign-in"
        loading={loading}
      />
      
      <div className="login-footer">
        <a href="#forgot">Forgot password?</a>
        <p>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
