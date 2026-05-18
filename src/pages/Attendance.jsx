import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import './Attendance.css'

export default function Attendance() {
    const allStudents = [
        { id: 1, name: 'Aditya Kumar', rollNo: 'CS-001', department: 'Computer Science' },
        { id: 2, name: 'Bhavna Singh', rollNo: 'CS-002', department: 'Computer Science' },
        { id: 3, name: 'Chloe Patel', rollNo: 'CS-003', department: 'Computer Science' },
        { id: 4, name: 'Deepak Nair', rollNo: 'CS-004', department: 'Computer Science' },
        { id: 5, name: 'Eshita Gupta', rollNo: 'CS-005', department: 'Computer Science' },
        { id: 6, name: 'Faisal Ahmed', rollNo: 'CS-006', department: 'Computer Science' },
        { id: 7, name: 'Giti Sharma', rollNo: 'CS-007', department: 'Computer Science' },
        { id: 8, name: 'Harish Reddy', rollNo: 'CS-008', department: 'Computer Science' },
        { id: 9, name: 'Isha Verma', rollNo: 'CS-009', department: 'Computer Science' },
        { id: 10, name: 'Jatin Singh', rollNo: 'CS-010', department: 'Computer Science' },
    ]

    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
    const [attendanceData, setAttendanceData] = useState({})
    const [filterStatus, setFilterStatus] = useState('all')

    // Initialize attendance data for selected date
    const getAttendanceForDate = (date) => {
        if (!attendanceData[date]) {
            const initialData = {}
            allStudents.forEach(student => {
                initialData[student.id] = null
            })
            return initialData
        }
        return attendanceData[date]
    }

    const currentDateAttendance = getAttendanceForDate(selectedDate)

    const handleMarkAttendance = (studentId, status) => {
        setAttendanceData(prev => ({
            ...prev,
            [selectedDate]: {
                ...getAttendanceForDate(selectedDate),
                [studentId]: status,
            },
        }))
    }

    const handleDateChange = (e) => {
        setSelectedDate(e.target.value)
    }

    const calculateAttendanceStats = () => {
        const attendance = currentDateAttendance
        const marked = Object.values(attendance).filter(status => status !== null)
        const present = Object.values(attendance).filter(status => status === 'present')
        const absent = Object.values(attendance).filter(status => status === 'absent')
        const unmarked = allStudents.length - marked.length

        const percentage = marked.length > 0 ? Math.round((present.length / allStudents.length) * 100) : 0

        return { present: present.length, absent: absent.length, unmarked, percentage, total: allStudents.length }
    }

    const stats = calculateAttendanceStats()

    const getFilteredStudents = () => {
        const attendance = currentDateAttendance
        if (filterStatus === 'present') {
            return allStudents.filter(s => attendance[s.id] === 'present')
        }
        if (filterStatus === 'absent') {
            return allStudents.filter(s => attendance[s.id] === 'absent')
        }
        if (filterStatus === 'unmarked') {
            return allStudents.filter(s => attendance[s.id] === null)
        }
        return allStudents
    }

    const filteredStudents = getFilteredStudents()
    const attendance = currentDateAttendance

    return (
        <div className="attendance-container">
            <Sidebar />

            <div className="attendance-main">
                <div className="attendance-navbar">
                    <h1 className="navbar-title">Attendance</h1>
                    <div className="navbar-user">
                        <span>Prof. Sarah Johnson</span>
                        <div className="user-avatar">SJ</div>
                    </div>
                </div>

                <div className="attendance-content">
                    <div className="content-header">
                        <h2>Attendance Management</h2>
                        <p className="content-subtitle">Mark and track student attendance</p>
                    </div>

                    <div className="date-selector-section">
                        <label htmlFor="attendance-date" className="date-label">
                            Select Date
                        </label>
                        <input
                            id="attendance-date"
                            type="date"
                            value={selectedDate}
                            onChange={handleDateChange}
                            className="date-input"
                        />
                    </div>

                    <div className="stats-cards">
                        <div className="stat-card total">
                            <div className="stat-header">
                                <h3>Total Students</h3>
                                <span className="stat-icon">👥</span>
                            </div>
                            <p className="stat-value">{stats.total}</p>
                        </div>

                        <div className="stat-card present">
                            <div className="stat-header">
                                <h3>Present</h3>
                                <span className="stat-icon">✓</span>
                            </div>
                            <p className="stat-value">{stats.present}</p>
                            <p className="stat-label">{Math.round((stats.present / stats.total) * 100)}%</p>
                        </div>

                        <div className="stat-card absent">
                            <div className="stat-header">
                                <h3>Absent</h3>
                                <span className="stat-icon">✕</span>
                            </div>
                            <p className="stat-value">{stats.absent}</p>
                            <p className="stat-label">{Math.round((stats.absent / stats.total) * 100)}%</p>
                        </div>

                        <div className="stat-card unmarked">
                            <div className="stat-header">
                                <h3>Unmarked</h3>
                                <span className="stat-icon">⊘</span>
                            </div>
                            <p className="stat-value">{stats.unmarked}</p>
                            <p className="stat-label">{Math.round((stats.unmarked / stats.total) * 100)}%</p>
                        </div>
                    </div>

                    <div className="attendance-percentage-section">
                        <div className="percentage-card">
                            <h3>Overall Attendance Percentage</h3>
                            <div className="percentage-display">
                                <div className="percentage-circle">
                                    <span className="percentage-value">{stats.percentage}%</span>
                                </div>
                                <div className="percentage-info">
                                    <p className="percentage-text">
                                        {stats.present} out of {stats.total} students present
                                    </p>
                                    <p className="percentage-subtext">
                                        {stats.unmarked > 0 && `${stats.unmarked} unmarked`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="filter-section">
                        <h3>Student Attendance</h3>
                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                                onClick={() => setFilterStatus('all')}
                            >
                                All ({allStudents.length})
                            </button>
                            <button
                                className={`filter-btn ${filterStatus === 'present' ? 'active' : ''}`}
                                onClick={() => setFilterStatus('present')}
                            >
                                Present ({stats.present})
                            </button>
                            <button
                                className={`filter-btn ${filterStatus === 'absent' ? 'active' : ''}`}
                                onClick={() => setFilterStatus('absent')}
                            >
                                Absent ({stats.absent})
                            </button>
                            <button
                                className={`filter-btn ${filterStatus === 'unmarked' ? 'active' : ''}`}
                                onClick={() => setFilterStatus('unmarked')}
                            >
                                Unmarked ({stats.unmarked})
                            </button>
                        </div>
                    </div>

                    <div className="attendance-section">
                        <table className="attendance-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Roll Number</th>
                                    <th>Department</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map(student => (
                                        <tr key={student.id}>
                                            <td>
                                                <div className="student-info">
                                                    <div className="student-avatar">
                                                        {student.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span>{student.name}</span>
                                                </div>
                                            </td>
                                            <td>{student.rollNo}</td>
                                            <td>{student.department}</td>
                                            <td>
                                                <span className={`status-badge status-${attendance[student.id] || 'unmarked'}`}>
                                                    {attendance[student.id] ? (
                                                        attendance[student.id].charAt(0).toUpperCase() + attendance[student.id].slice(1)
                                                    ) : (
                                                        'Unmarked'
                                                    )}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        className={`btn-present ${attendance[student.id] === 'present' ? 'active' : ''}`}
                                                        onClick={() => handleMarkAttendance(student.id, 'present')}
                                                        title="Mark Present"
                                                    >
                                                        ✓ Present
                                                    </button>
                                                    <button
                                                        className={`btn-absent ${attendance[student.id] === 'absent' ? 'active' : ''}`}
                                                        onClick={() => handleMarkAttendance(student.id, 'absent')}
                                                        title="Mark Absent"
                                                    >
                                                        ✕ Absent
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="no-results">
                                            No students found with this status.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}