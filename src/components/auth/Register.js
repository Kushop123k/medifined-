import React, { useState } from 'react';
import axios from 'axios';
import './Register.css'; // Import the CSS

const Register = () => {
  // State to hold form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer', // Default role
  });

  const { name, email, password, role } = formData;

  // Function to update state on input change
  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Function to handle form submission
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const newUser = { name, email, password, role };
      const res = await axios.post('http://localhost:5000/api/auth/register', newUser);

      console.log(res.data);
      alert('Registration successful! Please login.');
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.msg || 'Something went wrong');
    }
  };

  return (
    <div className="register-page">
      <div className="overlay"></div>
      <div className="register-box">
        <h1>Create Account</h1>
        <p className="subtitle">Register to access MediFind</p>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={onChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={onChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={onChange}
              placeholder="Enter a strong password"
              minLength="6"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Register as</label>
            <select name="role" value={role} onChange={onChange}>
              <option value="customer">Customer</option>
              <option value="shop_owner">Shop Owner</option>
            </select>
          </div>

          <button type="submit" className="btn-register">
            Register
          </button>
        </form>

        <div className="login-link">
          Already have an account?{' '}
          <a href="/login" className="link">Login here</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
