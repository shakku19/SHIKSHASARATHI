import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Link } from 'react-router-dom';
import './SignupForm.css';

const SignupForm = ({
  username,
  setUsername,
  email,
  setEmail,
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
    <form onSubmit={handleSubmit} className="signup-form">
      <div className="input-group">
        <label htmlFor="username">Username</label>
        <InputText
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Choose a username"
          className={errors.username ? 'p-invalid' : ''}
        />
        {errors.username && <small className="p-error">{errors.username}</small>}
      </div>

      <div className="input-group">
        <label htmlFor="email">Email</label>
        <InputText
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={errors.email ? 'p-invalid' : ''}
        />
        {errors.email && <small className="p-error">{errors.email}</small>}
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>
        <InputText
          id="password"
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          toggleMask
          feedback={false}
          className={errors.password ? 'p-invalid' : ''}
        />
        {errors.password && <small className="p-error">{errors.password}</small>}
      </div>

      <Button
        type="submit"
        label="Sign Up"
        className="signup-btn"
        icon="pi pi-user-plus"
        loading={loading}
      />

      <div className="signup-footer">
        <p>
          Already have an account? <Link to="/">Sign in</Link>
        </p>
      </div>
    </form>
  );
};

export default SignupForm;
