import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './css/LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const validateForm = () => {
    let errors = [];
    if (!username.trim()) {
      errors.push("Username is required");
    }
    if (password.length < 8) {
      errors.push("Password must be at least 8 characters long");
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formErrors = validateForm();
    if (formErrors.length > 0) {
      alert(formErrors.join("\n"));
    } else {
      console.log('Login attempt with:', username, password);
      const response = await fetch('http://127.0.0.1:8000/users/');
      const users = await response.json();
      const user = users.find(user => user.username === username);

      if (user) {
        console.log('User validated:', user);
        const assignedRole = username === "admin" ? "admin" : "customer";
        sessionStorage.setItem("role", assignedRole);
        navigate(assignedRole === "admin" ? '/admin/home-admin' : '/customer/home-customer');
      } else {
        console.error('Invalid username or password');
        alert('Invalid username or password');
      }
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit">Sign In</button>
        <p>Not yet registered? <a href="/customer/register">Register</a></p>
      </form>
    </div>
  );
}

export default LoginPage;
