import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './login.css'
import authEducationSvg from '../assets/illustrations/auth-education.svg'

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('admin');
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    const handleDemoLogin = (demoRole) => {
        setEmail(demoRole === 'admin' ? 'admin@university.edu' : 'teacher@university.edu');
        setPassword('password123');
        setRole(demoRole);
    };

    return (
        <div className="login-container">
            <div className="login-left">
                <div className="login-illustration">
                    <img
                        src={authEducationSvg}
                        alt="University Login Illustration"
                        style={{ width: '320px', maxWidth: '100%', borderRadius: '18px', boxShadow: '0 8px 32px rgba(80, 72, 229, 0.10)' }}
                    />
                </div>
                <div className="login-branding">
                    <div className="branding-logo">A</div>
                    <h1>AttendEase</h1>
                    <p className="branding-tagline">University Attendance Management Portal</p>
                </div>
                <div className="login-preview">
                    <div className="preview-card preview-card-1">
                        <div className="preview-header">Dashboard</div>
                        <div className="preview-content">
                            <div className="preview-stat">
                                <span className="preview-value">120</span>
                                <span className="preview-label">Total Students</span>
                            </div>
                            <div className="preview-stat">
                                <span className="preview-value">102</span>
                                <span className="preview-label">Present Today</span>
                            </div>
                        </div>
                    </div>
                    <div className="preview-card preview-card-2">
                        <div className="preview-header">Attendance</div>
                        <div className="preview-content">
                            <div className="preview-bar-item">
                                <span>CS-001</span>
                                <div className="preview-bar">
                                    <div className="preview-bar-fill" style={{ width: '95%' }}></div>
                                </div>
                                <span>95%</span>
                            </div>
                            <div className="preview-bar-item">
                                <span>CS-002</span>
                                <div className="preview-bar">
                                    <div className="preview-bar-fill" style={{ width: '88%' }}></div>
                                </div>
                                <span>88%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="login-right">
                <div className="login-card">
                    <div className="login-header">
                        <h2>Welcome Back</h2>
                        <p>Sign in to your university account</p>
                    </div>
                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="your.email@university.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`form-input ${errors.email ? 'error' : ''}`}
                                autoComplete="username"
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`form-input ${errors.password ? 'error' : ''}`}
                                autoComplete="current-password"
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="role">Login as</label>
                            <select
                                id="role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="form-input form-select"
                            >
                                <option value="admin">Administrator</option>
                                <option value="teacher">Teacher</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            className="btn-login"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    <div className="login-divider">
                        <span>or try demo accounts</span>
                    </div>
                    <div className="demo-buttons">
                        <button
                            type="button"
                            className="btn-demo"
                            onClick={() => handleDemoLogin('admin')}
                        >
                            Demo Admin
                        </button>
                        <button
                            type="button"
                            className="btn-demo"
                            onClick={() => handleDemoLogin('teacher')}
                        >
                            Demo Teacher
                        </button>
                    </div>
                    <div className="login-footer">
                        <a href="#" className="footer-link">Forgot password?</a>
                        <span className="footer-divider">•</span>
                        <a href="#" className="footer-link">Contact Support</a>
                    </div>
                </div>
            </div>
        </div>
    );
}