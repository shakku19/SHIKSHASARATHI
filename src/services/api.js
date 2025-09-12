// API base URL (can come from env variables)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

// API service for login
export const loginUser = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
      credentials: 'include', // keep this if your backend uses cookies
    });

    const result = await response.json();

    if (result.status === 'error') {
      return {
        success: false,
        message: result.message,
      };
    }

    return {
      success: true,
      user: result.data,
      message: result.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Something went wrong. Please try again.',
    };
  }
};

// API service for signup
export const registerUser = async (newUser) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newUser),
      credentials: 'include',
    });

    const result = await response.json();

    if (result.status === 'error') {
      return {
        success: false,
        message: result.message,
      };
    }

    return {
      success: true,
      user: result.data,
      message: result.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Something went wrong. Please try again.',
    };
  }
};
