import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './signup.css'
import authEducationSvg from '../assets/illustrations/auth-education.svg'

export default function Signup() {
    const navigate = useNavigate();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('teacher');
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        if (!fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        } else if (fullName.trim().length < 3) {
            newErrors.fullName = 'Name must be at least 3 characters';
        }
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
            newErrors.password = 'Password must contain uppercase, lowercase, and numbers';
        }
        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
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

    return (
        <div className="signup-container">
            <div className="signup-left">
                <div className="signup-illustration">
                    <img
                        src={authEducationSvg}
                        alt="University Signup Illustration"
                        style={{ width: '320px', maxWidth: '100%', borderRadius: '18px', boxShadow: '0 8px 32px rgba(80, 72, 229, 0.10)' }}
                    />
                </div>
                <div className="signup-branding">
                    <div className="branding-logo">A</div>
                    <h1>AttendEase</h1>
                    <p className="branding-tagline">University Attendance Management Portal</p>
                </div>
                <div className="signup-benefits">
                    <div className="benefit-item">
                        <span className="benefit-icon">✓</span>
                        <div>
                            <h4>Easy to Use</h4>
                            <p>Intuitive interface designed for educators</p>
                        </div>
                    </div>
                    <div className="benefit-item">
                        <span className="benefit-icon">✓</span>
                        <div>
                            <h4>Instant Analytics</h4>
                            <p>Real-time attendance tracking and reports</p>
                        </div>
                    </div>
                    <div className="benefit-item">
                        <span className="benefit-icon">✓</span>
                        <div>
                            <h4>Secure & Reliable</h4>
                            <p>University-grade security for data protection</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="signup-right">
                <div className="signup-card">
                    <div className="signup-header">
                        <h2>Create Account</h2>
                        <p>Join AttendEase and streamline attendance management</p>
                    </div>
                    <form onSubmit={handleSubmit} className="signup-form">
                        <div className="form-group">
                            <label htmlFor="fullName">Full Name</label>
                            <input
                                id="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className={`form-input ${errors.fullName ? 'error' : ''}`}
                                autoComplete="name"
                            />
                            {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                        </div>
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
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Create a strong password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`form-input ${errors.password ? 'error' : ''}`}
                                    autoComplete="new-password"
                                />
                                {errors.password && <span className="error-message">{errors.password}</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="confirmPassword">Confirm Password</label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Re-enter your password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                                    autoComplete="new-password"
                                />
                                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="role">Register as</label>
                            <select
                                id="role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="form-input form-select"
                            >
                                <option value="teacher">Teacher</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>
                        <div className="form-checkbox">
                            <input type="checkbox" id="terms" defaultChecked />
                            <label htmlFor="terms">
                                I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
                            </label>
                        </div>
                        <button
                            type="submit"
                            className="btn-signup"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Creating Account...' : 'Sign Up'}
                        </button>
                    </form>
                    <div className="signup-footer">
                        <p className="footer-text">
                            Already have an account?{' '}
                            <a href="/login" className="login-link" onClick={() => navigate('/login')}>
                                Sign In
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}