import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import api from '../services/api';

const loginStyles = `
  @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
  @keyframes blob { 0%,100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -50px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  .login-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f0f9ff 0%, #f3e8ff 50%, #faf5ff 100%); position: relative; overflow: hidden; padding: 1rem; }
  .login-blobs { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .blob { position: absolute; width: 18rem; height: 18rem; border-radius: 50%; mix-blend-mode: multiply; filter: blur(3xl); opacity: 0.2; animation: blob 7s infinite; }
  .blob-1 { background: #93c5fd; top: 5rem; right: 5rem; }
  .blob-2 { background: #c4b5fd; bottom: 5rem; left: 5rem; animation-delay: 2s; }
  .login-content { position: relative; z-index: 10; width: 100%; max-width: 28rem; }
  .login-card { background: white; border-radius: 1.5rem; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04); border: 1px solid #f3f4f6; padding: 2rem; animation: fadeIn 0.4s ease-out; }
  .login-header { text-align: center; margin-bottom: 2rem; }
  .login-icon { display: inline-flex; align-items: center; justify-content: center; width: 3.5rem; height: 3.5rem; background: linear-gradient(to bottom right, #4f46e5, #9333ea); border-radius: 0.75rem; font-size: 1.5rem; margin-bottom: 1rem; }
  .login-title { font-size: 1.875rem; font-weight: 800; color: #111827; margin: 0.5rem 0; font-family: 'Poppins', sans-serif; }
  .login-subtitle { color: #4b5563; font-size: 0.875rem; margin-top: 0.5rem; }
  .form-group { margin-bottom: 1.25rem; }
  .form-label { display: block; font-size: 0.875rem; font-weight: 600; color: #374151; margin-bottom: 0.625rem; }
  .form-input { width: 100%; padding: 0.75rem 1rem; border: 2px solid #e5e7eb; border-radius: 0.75rem; font-size: 1rem; color: #111827; transition: all 0.3s ease; font-family: inherit; }
  .form-input:focus { outline: none; border-color: #4f46e5; box-shadow: 0 0 0 3px rgba(79,70,229,0.1); }
  .form-input::placeholder { color: #9ca3af; }
  .submit-btn { width: 100%; padding: 0.75rem; background: linear-gradient(to right, #4f46e5, #9333ea); color: white; font-weight: 600; border: none; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s ease; font-size: 1rem; }
  .submit-btn:hover:not(:disabled) { box-shadow: 0 0 20px rgba(79,70,229,0.3); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .spinner { display: inline-block; width: 1rem; height: 1rem; border: 2px solid white; border-top-color: transparent; border-radius: 50%; animation: spin 0.6s linear infinite; }
  .loading-text { display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
  .divider { position: relative; margin: 1.5rem 0; }
  .divider-line { border-top: 1px solid #e5e7eb; }
  .divider-text { position: absolute; top: -0.5rem; left: 50%; transform: translateX(-50%); background: white; padding: 0 0.5rem; color: #9ca3af; font-size: 0.875rem; }
  .signup-link { text-align: center; color: #4b5563; font-size: 0.875rem; }
  .signup-link a { color: #4f46e5; font-weight: 600; text-decoration: none; transition: color 0.3s ease; }
  .signup-link a:hover { color: #4338ca; }
  .footer-text { text-align: center; font-size: 0.75rem; color: #9ca3af; margin-top: 2rem; }
`;

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast, ToastContainer } = useToast();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post('/api/auth/login', formData);
      if (res.data.success) {
        addToast('Welcome back!', 'success');
        login(res.data.token, res.data.user);
        navigate('/dashboard');
      } else {
        addToast(res.data.message || 'Login failed', 'error');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Login error', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{loginStyles}</style>
      <div className="login-container">
        <ToastContainer />
        <div className="login-blobs">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>
        <div className="login-content">
          <div className="login-card">
            <div className="login-header">
              <div className="login-icon">🎓</div>
              <h1 className="login-title">Welcome Back</h1>
              <p className="login-subtitle">Sign in to continue your AI-powered learning journey</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} className="form-input" placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input type="password" name="password" required value={formData.password} onChange={handleChange} className="form-input" placeholder="••••••••" />
              </div>
              <button type="submit" disabled={loading} className="submit-btn">
                {loading ? (<span className="loading-text"><span className="spinner"></span>Signing in…</span>) : 'Sign In'}
              </button>
            </form>
            <div className="divider"><div className="divider-line"></div><div className="divider-text">or</div></div>
            <p className="signup-link">Don't have an account? <Link to="/register">Create one free</Link></p>
          </div>
          <p className="footer-text">By signing in, you agree to our Terms & Conditions</p>
        </div>
      </div>
    </>
  );
}