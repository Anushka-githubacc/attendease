import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

export default function Sidebar() {
    const location = useLocation()

    const navItems = [
        { path: '/dashboard', icon: '📊', label: 'Dashboard', id: 'dashboard' },
        { path: '/students', icon: '👥', label: 'Students', id: 'students' },
        { path: '/attendance', icon: '📝', label: 'Attendance', id: 'attendance' },
        { path: '/reports', icon: '📈', label: 'Reports', id: 'reports' },
    ]

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-icon">A</div>
                </div>
                <div className="brand-info">
                    <h1>AttendEase</h1>
                    <p className="brand-subtitle">Management</p>
                </div>
            </div>

            <div className="sidebar-divider"></div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <p className="nav-section-title">Main</p>
                    {navItems.map((item) => (
                        <Link
                            key={item.id}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                            {location.pathname === item.path && <span className="nav-indicator"></span>}
                        </Link>
                    ))}
                </div>
            </nav>

            <div className="sidebar-footer">
                <div className="footer-card">
                    <p className="footer-message">Need help?</p>
                    <a href="#" className="footer-link">Contact Support</a>
                </div>
                <p className="footer-text">© 2026 University System</p>
            </div>
        </div>
    )
}