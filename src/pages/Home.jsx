
import { useNavigate } from 'react-router-dom';
import './Home.css';
import educationSvg from '../assets/illustrations/education.svg';
import dashboardPreview from '../assets/illustrations/student-dashboard-banner.svg';

export default function Home() {
    const navigate = useNavigate();

    // Features and statistics
    const features = [
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#ede9fe"/><path d="M12 28V12h16v16H12zm2-2h12V14H14v12zm2-2v-8h8v8h-8z" fill="#7c3aed"/></svg>
            ),
            title: 'Real-time Attendance',
            description: 'Instantly mark and monitor student attendance with a seamless, intuitive interface.'
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#f0fdfa"/><path d="M12 28V12h16v16H12zm2-2h12V14H14v12zm2-2v-8h8v8h-8z" fill="#06b6d4"/></svg>
            ),
            title: 'Analytics & Insights',
            description: 'Visualize trends and generate actionable reports for improved academic outcomes.'
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#fef9c3"/><path d="M20 12a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" fill="#f59e42"/></svg>
            ),
            title: 'Student Management',
            description: 'Maintain accurate student records, profiles, and enrollment details.'
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#f3e8ff"/><path d="M28 18v2h-8v-2h8zm-8 4v2h8v-2h-8zm-4-8h2v12h-2V14z" fill="#a21caf"/></svg>
            ),
            title: 'Flexible Scheduling',
            description: 'Support for multiple classes, departments, and custom attendance schedules.'
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#fef2f2"/><path d="M20 12v8l6 3.5-1 1.7-7-4.2V12h2zm0 16a8 8 0 100-16 8 8 0 000 16z" fill="#dc2626"/></svg>
            ),
            title: 'Automated Alerts',
            description: 'Get notified for low attendance and critical intervention needs.'
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#f0fdfa"/><path d="M16 24v-2h8v2h-8zm0-4v-2h8v2h-8zm0-4v-2h8v2h-8z" fill="#0ea5e9"/></svg>
            ),
            title: 'Export Reports',
            description: 'Download attendance reports in multiple formats for compliance.'
        }
    ];

    const statistics = [
        { value: '500+', label: 'Universities Using' },
        { value: '50K+', label: 'Students Tracked' },
        { value: '98%', label: 'Uptime Guaranteed' },
        { value: '24/7', label: 'Support Available' }
    ];

    return (
        <div className="home-page">
            {/* Navigation */}
            <nav className="navbar">
                <div className="navbar-container">
                    <div className="navbar-logo">
                        <span className="logo-icon">A</span>
                        <span>AttendEase</span>
                    </div>
                    <div className="navbar-buttons">
                        <button className="nav-btn secondary" onClick={() => navigate('/login')}>Sign In</button>
                        <button className="nav-btn primary" onClick={() => navigate('/login')}>Get Started</button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Modern University Attendance Platform
                        </h1>
                        <p className="hero-subtitle">
                            AttendEase empowers educational institutions with real-time attendance, analytics, and seamless student management—all in one elegant dashboard.
                        </p>
                        <div className="hero-buttons">
                            <button className="btn btn-primary" onClick={() => navigate('/login')}>Launch Dashboard</button>
                            <button className="btn btn-secondary" onClick={() => window.open('https://www.youtube.com/results?search_query=university+attendance+dashboard+demo','_blank')}>Watch Demo</button>
                        </div>
                    </div>
                    <div className="hero-visual">
                        {/* Local educational SVG illustration */}
                        <img
                            src={educationSvg}
                            alt="Educational Illustration"
                            className="hero-illustration"
                        />
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="statistics-section">
                <div className="statistics-container">
                    {statistics.map((stat, idx) => (
                        <div key={idx} className="statistic-card">
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-desc">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="features-container">
                    <div className="section-header">
                        <h2>Powerful Features</h2>
                        <p>Everything you need to manage student attendance effectively</p>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, idx) => (
                            <div key={idx} className="feature-card">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dashboard Preview Section */}
            <section className="preview-section">
                <div className="preview-container">
                    <div className="section-header">
                        <h2>Professional Dashboard Interface</h2>
                        <p>Clean, intuitive, and designed for daily use</p>
                    </div>
                    <div className="preview-content">
                        <div className="preview-grid">
                            <div className="preview-item">
                                <div className="preview-header">Dashboard Preview</div>
                                <img
                                    src={dashboardPreview}
                                    alt="Dashboard Preview"
                                    className="dashboard-preview-img"
                                />
                            </div>
                            <div className="preview-item">
                                <div className="preview-header">Recent Records</div>
                                <div className="preview-table">
                                    <div className="table-row header">
                                        <span>Name</span>
                                        <span>Status</span>
                                    </div>
                                    <div className="table-row">
                                        <span>Aditya Kumar</span>
                                        <span className="badge present">Present</span>
                                    </div>
                                    <div className="table-row">
                                        <span>Bhavna Singh</span>
                                        <span className="badge present">Present</span>
                                    </div>
                                    <div className="table-row">
                                        <span>Chloe Patel</span>
                                        <span className="badge absent">Absent</span>
                                    </div>
                                </div>
                            </div>
                            <div className="preview-item">
                                <div className="preview-header">Statistics</div>
                                <div className="preview-stats">
                                    <div className="stat-box">
                                        <div className="stat-num">120</div>
                                        <div className="stat-txt">Total Students</div>
                                    </div>
                                    <div className="stat-box">
                                        <div className="stat-num">102</div>
                                        <div className="stat-txt">Present Today</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-container">
                    <div className="cta-content">
                        <h2>Ready to Improve Attendance Management?</h2>
                        <p>Join hundreds of educational institutions using AttendEase to streamline their attendance tracking.</p>
                        <div className="cta-buttons">
                            <button className="btn btn-primary" onClick={() => navigate('/login')}>Start Free Trial</button>
                            <button className="btn btn-white">Contact Sales</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-grid">
                        <div className="footer-col">
                            <h4>AttendEase</h4>
                            <p>Professional attendance management for educational institutions.</p>
                        </div>
                        <div className="footer-col">
                            <h5>Product</h5>
                            <ul>
                                <li><a href="#features">Features</a></li>
                                <li><a href="#pricing">Pricing</a></li>
                                <li><a href="#docs">Documentation</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h5>Company</h5>
                            <ul>
                                <li><a href="#about">About</a></li>
                                <li><a href="#blog">Blog</a></li>
                                <li><a href="#careers">Careers</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h5>Legal</h5>
                            <ul>
                                <li><a href="#privacy">Privacy Policy</a></li>
                                <li><a href="#terms">Terms of Service</a></li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 AttendEase. All rights reserved.</p>
                        <div className="footer-social">
                            <a href="#" className="social-link">Twitter</a>
                            <a href="#" className="social-link">LinkedIn</a>
                            <a href="#" className="social-link">GitHub</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}