import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import './Auth.css';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../utils/api';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
    setSuccess('');
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    try {
      const response = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
      if (response.data.success) {
        setSuccess('Account created successfully! Redirecting to dashboard...');
        login(response.data.data);
        setTimeout(() => navigate('/user'), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card scale-up">
          <div className="auth-header">
            <h1>Join Glow & Charm</h1>
            <p>Create your account and start shopping</p>
          </div>

          {error && <div className="auth-error">{error}</div>}
          {success && <div className="auth-success">{success}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Full Name
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
            </label>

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
                  placeholder="Enter a password (min 6 chars)"
                  required
                />
                <button type="button" className="pw-toggle" onClick={() => setShowPassword(p => !p)} tabIndex={-1}>
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>

            <label>
              Confirm Password
              <div className="password-wrap">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                />
                <button type="button" className="pw-toggle" onClick={() => setShowConfirm(p => !p)} tabIndex={-1}>
                  {showConfirm ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="google-signin-container">
            <div className="google-divider"><span>Or sign up with</span></div>
            <GoogleSignInButton onSuccess={handleLoggedIn} onError={(msg) => setError(msg)} />
          </div>

          <div className="auth-footer">
            <p>Already have an account?</p>
            <Link to="/login">Login here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
