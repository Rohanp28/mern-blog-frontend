import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login, reset } from '../store/slices/authSlice';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isSuccess) {
      navigate('/');
    }
    return () => {
      dispatch(reset());
    };
  }, [isSuccess, navigate, dispatch]);

  const handleChange = (e) => {
    const fieldName = e.target.name === 'login-email' ? 'email' : 
                     e.target.name === 'login-password' ? 'password' : 
                     e.target.name;
    setFormData({
      ...formData,
      [fieldName]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to continue to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" autoComplete="off">
          {/* Hidden fields to prevent browser autofill */}
          <input
            type="text"
            name="fake-email"
            autoComplete="off"
            style={{ position: 'absolute', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}
            tabIndex="-1"
          />
          <input
            type="password"
            name="fake-password"
            autoComplete="off"
            style={{ position: 'absolute', opacity: 0, height: 0, width: 0, overflow: 'hidden' }}
            tabIndex="-1"
          />
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              name="login-email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              autoComplete="nope"
              data-lpignore="true"
              data-form-type="other"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="login-password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              autoComplete="new-password"
              data-lpignore="true"
              data-form-type="other"
            />
          </div>

          {isError && <div className="error-message">{message}</div>}

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

