import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import api from '../services/api';

const registerStyles = `
  @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
  @keyframes blob { 0%,100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -50px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); } }
  @keyframes spin { to { transform: rotate(360deg); } }

  .register-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #fce7f3 100%);
    position: relative;
    overflow: hidden;
    padding: 1rem;
  }

  .register-blobs {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }

  .blob {
    position: absolute;
    width: 18rem;
    height: 18rem;
    border-radius: 50%;
    opacity: 0.2;
    animation: blob 7s infinite;
  }

  .blob-1 { background: #c4b5fd; top: 4rem; right: 4rem; }
  .blob-2 { background: #fbcfe8; bottom: 4rem; left: 4rem; animation-delay: 2s; }

  .register-content {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 28rem;
  }

  .register-card {
    background: white;
    border-radius: 1.5rem;
    padding: 2rem;
    border: 1px solid #f3f4f6;
    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1),
                0 10px 10px -5px rgba(0,0,0,0.04);
    animation: fadeIn 0.4s ease-out;
  }

  .register-header {
    text-align: center;
    margin-bottom: 2rem;
  }

  .register-icon {
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 0.75rem;
    background: linear-gradient(to bottom right, #a855f7, #ec4899);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .register-title {
    font-size: 1.875rem;
    font-weight: 800;
    color: #111827;
    font-family: 'Poppins', sans-serif;
  }

  .register-subtitle {
    font-size: 0.875rem;
    color: #4b5563;
    margin-top: 0.5rem;
  }

  .form-group { margin-bottom: 1.25rem; }

  .form-label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.5rem;
  }

  .form-input {
    width: 100%;
    padding: 0.75rem 1rem;
    border-radius: 0.75rem;
    border: 2px solid #e5e7eb;
    font-size: 1rem;
    transition: all 0.3s ease;
  }

  .form-input:focus {
    outline: none;
    border-color: #a855f7;
    box-shadow: 0 0 0 3px rgba(168,85,247,0.15);
  }

  .submit-btn {
    width: 100%;
    padding: 0.75rem;
    border-radius: 0.75rem;
    background: linear-gradient(to right, #a855f7, #ec4899);
    color: white;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .submit-btn:hover:not(:disabled) {
    box-shadow: 0 0 20px rgba(168,85,247,0.3);
  }

  .submit-btn:disabled { opacity: 0.5; }

  .spinner {
    width: 1rem;
    height: 1rem;
    border: 2px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }

  .divider {
    position: relative;
    margin: 1.5rem 0;
    border-top: 1px solid #e5e7eb;
  }

  .divider span {
    position: absolute;
    top: -0.6rem;
    left: 50%;
    transform: translateX(-50%);
    background: white;
    padding: 0 0.5rem;
    font-size: 0.75rem;
    color: #9ca3af;
  }

  .signin-link {
    text-align: center;
    font-size: 0.875rem;
    color: #4b5563;
  }

  .signin-link a {
    color: #a855f7;
    font-weight: 600;
  }

  .footer-text {
    text-align: center;
    font-size: 0.75rem;
    color: #9ca3af;
    margin-top: 2rem;
  }
`;

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast, ToastContainer } = useToast();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }

    if (formData.password.length < 6) {
      addToast('Password must be at least 6 characters', 'warning');
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/api/auth/register', formData);
      if (res.data.success) {
        addToast(`Welcome ${formData.name}!`, 'success');
        login(res.data.token, res.data.user);
        navigate('/dashboard');
      } else {
        addToast(res.data.message || 'Registration failed', 'error');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Registration error', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{registerStyles}</style>
      <div className="register-container">
        <ToastContainer />

        <div className="register-blobs">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>

        <div className="register-content">
          <div className="register-card">
            <div className="register-header">
              <div className="register-icon">✨</div>
              <h1 className="register-title">Create Account</h1>
              <p className="register-subtitle">Join your AI-powered learning journey</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" name="name" required onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" name="email" type="email" required onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" name="password" type="password" required onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input className="form-input" name="confirmPassword" type="password" required onChange={handleChange} />
              </div>

              <button className="submit-btn" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Create Account'}
              </button>
            </form>

            <div className="divider"><span>or</span></div>

            <p className="signin-link">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>

          <p className="footer-text">
            By creating an account, you agree to our Terms & Conditions
          </p>
        </div>
      </div>
    </>
  );
}