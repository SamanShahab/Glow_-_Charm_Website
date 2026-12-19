import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import './Auth.css';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../utils/api';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLoggedIn = (data) => {
    login(data);
    navigate(data.role === 'admin' ? '/admin' : '/user');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await authAPI.login(formData);
      if (response.data.success) {
        login(response.data.data);
        navigate(response.data.data.role === 'admin' ? '/admin' : '/user');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card scale-up">
          <div className="auth-header">
            <h1>Welcome Back</h1>
            <p>Login to your Glow & Charm account</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Email Address
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
            </label>

            <label>
              Password
              <div className="password-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
                <button type="button" className="pw-toggle" onClick={() => setShowPassword(p => !p)} tabIndex={-1}>
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="google-signin-container">
            <div className="google-divider"><span>Or continue with</span></div>
            <GoogleSignInButton onSuccess={handleLoggedIn} onError={(msg) => setError(msg)} />
          </div>

          <div className="auth-footer">
            <p>Don't have an account?</p>
            <Link to="/register">Create one now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
