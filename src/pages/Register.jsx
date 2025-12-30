import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register, reset } from '../store/slices/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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
    const fieldName = e.target.name === 'register-name' ? 'name' :
                     e.target.name === 'register-email' ? 'email' :
                     e.target.name === 'register-password' ? 'password' :
                     e.target.name === 'register-confirmPassword' ? 'confirmPassword' :
                     e.target.name;
    setFormData({
      ...formData,
      [fieldName]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    dispatch(register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    }));
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join our community and start sharing your thoughts</p>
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
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="register-name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              autoComplete="off"
              data-lpignore="true"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              name="register-email"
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
              name="register-password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password (min 6 characters)"
              autoComplete="new-password"
              data-lpignore="true"
              data-form-type="other"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="register-confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm your password"
              autoComplete="new-password"
              data-lpignore="true"
              data-form-type="other"
            />
          </div>

          {isError && <div className="error-message">{message}</div>}

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

