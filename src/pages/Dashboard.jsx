import Sidebar from '../components/Sidebar'
import './Dashboard.css'

export default function Dashboard() {
    const attendanceData = [
        { id: 1, studentName: 'Aditya Kumar', rollNo: 'CS-001', date: 'May 17, 2026', status: 'Present' },
        { id: 2, studentName: 'Bhavna Singh', rollNo: 'CS-002', date: 'May 17, 2026', status: 'Present' },
        { id: 3, studentName: 'Chloe Patel', rollNo: 'CS-003', date: 'May 17, 2026', status: 'Absent' },
        { id: 4, studentName: 'Deepak Nair', rollNo: 'CS-004', date: 'May 17, 2026', status: 'Present' },
        { id: 5, studentName: 'Eshita Gupta', rollNo: 'CS-005', date: 'May 17, 2026', status: 'Present' },
        { id: 6, studentName: 'Faisal Ahmed', rollNo: 'CS-006', date: 'May 17, 2026', status: 'Late' },
    ]

    const currentDate = new Date()
    const formattedDate = currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="dashboard-main">
                <header className="dashboard-navbar">
                    <div className="navbar-left">
                        <h1 className="navbar-title">Admin Dashboard</h1>
                        <p className="navbar-date">{formattedDate}</p>
                    </div>
                    <div className="navbar-right">
                        <div className="quick-actions">
                            <button className="quick-btn">+ New Class</button>
                            <button className="quick-btn outline">Import</button>
                        </div>
                        <div className="navbar-user">
                            <div className="notification-icon">🔔<span className="notify-count">3</span></div>
                            <div className="user-avatar">SJ</div>
                        </div>
                    </div>
                </header>

                <main className="dashboard-content">
                    <section className="top-grid">
                        <div className="analytics-cards">
                            <div className="analytics-card">
                                <div className="card-top">
                                    <h3>Total Students</h3>
                                    <div className="card-icon">👥</div>
                                </div>
                                <div className="card-bottom">
                                    <div className="analytics-value">1,245</div>
                                    <div className="analytics-trend positive">+4.2% this month</div>
                                </div>
                            </div>

                            <div className="analytics-card">
                                <div className="card-top">
                                    <h3>Avg Attendance</h3>
                                    <div className="card-icon">📈</div>
                                </div>
                                <div className="card-bottom">
                                    <div className="analytics-value">88%</div>
                                    <div className="analytics-trend">Stable</div>
                                </div>
                            </div>

                            <div className="analytics-card">
                                <div className="card-top">
                                    <h3>Classes Today</h3>
                                    <div className="card-icon">📚</div>
                                </div>
                                <div className="card-bottom">
                                    <div className="analytics-value">8</div>
                                    <div className="analytics-trend">2 ongoing</div>
                                </div>
                            </div>

                            <div className="analytics-card">
                                <div className="card-top">
                                    <h3>Low Attendance</h3>
                                    <div className="card-icon">⚠️</div>
                                </div>
                                <div className="card-bottom">
                                    <div className="analytics-value">12</div>
                                    <div className="analytics-trend negative">Needs attention</div>
                                </div>
                            </div>
                        </div>

                        <div className="attendance-overview">
                            <div className="overview-header">
                                <h3>Today's Attendance</h3>
                                <div className="overview-sub">CS Dept — Section A</div>
                            </div>
                            <div className="overview-body">
                                <div className="attendance-circle">
                                    <svg viewBox="0 0 36 36" className="circular-chart">
                                        <path className="circle-bg" d="M18 2.0845
                                            a 15.9155 15.9155 0 0 1 0 31.831
                                            a 15.9155 15.9155 0 0 1 0 -31.831"/>
                                        <path className="circle" strokeDasharray="88, 100" d="M18 2.0845
                                            a 15.9155 15.9155 0 0 1 0 31.831
                                            a 15.9155 15.9155 0 0 1 0 -31.831"/>
                                        <text x="18" y="20.35" className="percentage">88%</text>
                                    </svg>
                                </div>
                                <div className="overview-list">
                                    <div className="overview-item"><span>Present</span><strong>102</strong></div>
                                    <div className="overview-item"><span>Absent</span><strong>18</strong></div>
                                    <div className="overview-item"><span>Late</span><strong>6</strong></div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="mid-grid">
                        <div className="charts-panel">
                            <div className="panel-header">
                                <h3>Attendance Trends</h3>
                                <div className="panel-actions">Last 30 days</div>
                            </div>
                            <div className="chart-area">
                                {/* Simple sparkline-like bars using CSS */}
                                <div className="sparkline">
                                    {[70,80,78,85,88,90,87,89,92,88,85,90,91,87,88,86,89,90,92,93,88,85,87,89,90,91,88,87,89,90].map((v,i)=>(
                                        <div key={i} className="spark-bar" style={{height: `${v/1.6}%`}} title={`${v}%`}></div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <aside className="side-panel">
                            <div className="panel-header">
                                <h3>Notifications</h3>
                                <div className="panel-actions">Mark all read</div>
                            </div>
                            <ul className="notifications">
                                <li><strong>Low Attendance:</strong> Chloe Patel (62%) — Review</li>
                                <li><strong>New Enrollment:</strong> Harish Reddy added to CS-102</li>
                                <li><strong>Export Ready:</strong> Monthly report available</li>
                            </ul>
                            <div className="recent-activity">
                                <h4>Recent Activity</h4>
                                <ul>
                                    <li>Prof. Smith exported April report</li>
                                    <li>Attendance corrected for CS-001</li>
                                    <li>New class CS-205 scheduled</li>
                                </ul>
                            </div>
                        </aside>
                    </section>

                    <section className="table-section">
                        <div className="section-header">
                            <h2>Recent Attendance Records</h2>
                            <a href="#" className="view-all">View All →</a>
                        </div>
                        <div className="table-wrapper">
                            <table className="attendance-table">
                                <thead>
                                    <tr>
                                        <th>Student Name</th>
                                        <th>Roll Number</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendanceData.map((record) => (
                                        <tr key={record.id}>
                                            <td className="student-cell"><div className="student-avatar">{record.studentName.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>{record.studentName}</td>
                                            <td>{record.rollNo}</td>
                                            <td>{record.date}</td>
                                            <td><span className={`status-badge status-${record.status.toLowerCase()}`}>{record.status}</span></td>
                                            <td><button className="table-btn">Details</button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    )
}