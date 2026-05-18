import Sidebar from '../components/Sidebar'
import './Reports.css'

export default function Reports() {
    const analyticsData = {
        averageAttendance: 85,
        totalWorkingDays: 22,
        highestAttendance: 98,
        lowestAttendance: 62,
    }

    const lowAttendanceStudents = [
        { id: 1, name: 'Chloe Patel', rollNo: 'CS-003', attendance: 62, status: 'warning' },
        { id: 2, name: 'Harish Reddy', rollNo: 'CS-008', attendance: 68, status: 'warning' },
        { id: 3, name: 'Eshita Gupta', rollNo: 'CS-005', attendance: 70, status: 'caution' },
        { id: 4, name: 'Deepak Nair', rollNo: 'CS-004', attendance: 74, status: 'caution' },
        { id: 5, name: 'Faisal Ahmed', rollNo: 'CS-006', attendance: 78, status: 'caution' },
    ]

    const monthlyData = [
        { month: 'January', present: 95, absent: 5, total: 100 },
        { month: 'February', present: 88, absent: 12, total: 100 },
        { month: 'March', present: 92, absent: 8, total: 100 },
        { month: 'April', present: 85, absent: 15, total: 100 },
        { month: 'May', present: 87, absent: 13, total: 100 },
    ]

    const departmentData = [
        { department: 'Computer Science', attendance: 87, students: 45 },
        { department: 'Electronics', attendance: 82, students: 38 },
        { department: 'Mechanical', attendance: 80, students: 42 },
        { department: 'Civil', attendance: 88, students: 40 },
    ]

    const handleExportReport = () => {
        const reportData = {
            generatedOn: new Date().toLocaleDateString(),
            analytics: analyticsData,
            monthlyData,
            departmentData,
            lowAttendance: lowAttendanceStudents,
        }

        const dataStr = JSON.stringify(reportData, null, 2)
        const dataBlob = new Blob([dataStr], { type: 'application/json' })
        const url = URL.createObjectURL(dataBlob)
        const link = document.createElement('a')
        link.href = url
        link.download = `attendance-report-${new Date().toISOString().split('T')[0]}.json`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }

    return (
        <div className="reports-container">
            <Sidebar />

            <div className="reports-main">
                <div className="reports-navbar">
                    <h1 className="navbar-title">Reports</h1>
                    <div className="navbar-user">
                        <span>Prof. Sarah Johnson</span>
                        <div className="user-avatar">SJ</div>
                    </div>
                </div>

                <div className="reports-content">
                    <div className="content-header">
                        <div>
                            <h2>Attendance Analytics</h2>
                            <p className="content-subtitle">Comprehensive attendance insights and trends</p>
                        </div>
                        <button className="btn-export" onClick={handleExportReport}>
                            📥 Export Report
                        </button>
                    </div>

                    <div className="analytics-cards">
                        <div className="analytics-card">
                            <div className="card-top">
                                <h3>Average Attendance</h3>
                                <span className="card-icon">📊</span>
                            </div>
                            <div className="card-bottom">
                                <p className="analytics-value">{analyticsData.averageAttendance}%</p>
                                <p className="analytics-trend">↑ 5% from last month</p>
                            </div>
                        </div>

                        <div className="analytics-card">
                            <div className="card-top">
                                <h3>Working Days</h3>
                                <span className="card-icon">📅</span>
                            </div>
                            <div className="card-bottom">
                                <p className="analytics-value">{analyticsData.totalWorkingDays}</p>
                                <p className="analytics-trend">Current semester</p>
                            </div>
                        </div>

                        <div className="analytics-card">
                            <div className="card-top">
                                <h3>Highest Attendance</h3>
                                <span className="card-icon">🏆</span>
                            </div>
                            <div className="card-bottom">
                                <p className="analytics-value">{analyticsData.highestAttendance}%</p>
                                <p className="analytics-trend">Aditya Kumar</p>
                            </div>
                        </div>

                        <div className="analytics-card">
                            <div className="card-top">
                                <h3>Lowest Attendance</h3>
                                <span className="card-icon">⚠</span>
                            </div>
                            <div className="card-bottom">
                                <p className="analytics-value">{analyticsData.lowestAttendance}%</p>
                                <p className="analytics-trend">Chloe Patel</p>
                            </div>
                        </div>
                    </div>

                    <div className="charts-section">
                        <h2>Department Attendance Analysis</h2>

                        <div className="chart-container">
                            <div className="chart">
                                {departmentData.map((dept, index) => (
                                    <div key={index} className="chart-bar-group">
                                        <div className="chart-bar-label">{dept.department}</div>
                                        <div className="chart-bar-wrapper">
                                            <div
                                                className="chart-bar"
                                                style={{
                                                    width: `${dept.attendance}%`,
                                                    backgroundColor: dept.attendance >= 85 ? '#059669' : '#f59e0b',
                                                }}
                                            ></div>
                                        </div>
                                        <div className="chart-bar-value">{dept.attendance}%</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="summary-section">
                        <div className="monthly-summary">
                            <h2>Monthly Attendance Summary</h2>

                            <table className="summary-table">
                                <thead>
                                    <tr>
                                        <th>Month</th>
                                        <th>Present</th>
                                        <th>Absent</th>
                                        <th>Percentage</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {monthlyData.map((month, index) => (
                                        <tr key={index}>
                                            <td className="month-name">{month.month}</td>
                                            <td>
                                                <span className="badge badge-present">{month.present}</span>
                                            </td>
                                            <td>
                                                <span className="badge badge-absent">{month.absent}</span>
                                            </td>
                                            <td>
                                                <div className="progress-bar">
                                                    <div
                                                        className="progress-fill"
                                                        style={{
                                                            width: `${(month.present / month.total) * 100}%`,
                                                        }}
                                                    ></div>
                                                </div>
                                                <span className="progress-text">{Math.round((month.present / month.total) * 100)}%</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="low-attendance">
                            <h2>Low Attendance Warning List</h2>

                            <div className="warning-list">
                                {lowAttendanceStudents.map(student => (
                                    <div key={student.id} className={`warning-item warning-${student.status}`}>
                                        <div className="warning-header">
                                            <div className="warning-info">
                                                <h4>{student.name}</h4>
                                                <p className="warning-roll">{student.rollNo}</p>
                                            </div>
                                            <div className="warning-badge">
                                                {student.attendance}%
                                            </div>
                                        </div>
                                        <div className="warning-bar">
                                            <div
                                                className="warning-bar-fill"
                                                style={{ width: `${student.attendance}%` }}
                                            ></div>
                                        </div>
                                        <p className="warning-text">
                                            {student.status === 'warning'
                                                ? 'Critical: Attendance below 65%'
                                                : 'Alert: Attendance below 75%'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}