import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import './Students.css'

export default function Students() {
    const [students, setStudents] = useState([
        { id: 1, name: 'Aditya Kumar', rollNo: 'CS-001', email: 'aditya.kumar@uni.edu', phone: '9876543210', enrollmentDate: 'Jan 15, 2024' },
        { id: 2, name: 'Bhavna Singh', rollNo: 'CS-002', email: 'bhavna.singh@uni.edu', phone: '9876543211', enrollmentDate: 'Jan 15, 2024' },
        { id: 3, name: 'Chloe Patel', rollNo: 'CS-003', email: 'chloe.patel@uni.edu', phone: '9876543212', enrollmentDate: 'Jan 15, 2024' },
        { id: 4, name: 'Deepak Nair', rollNo: 'CS-004', email: 'deepak.nair@uni.edu', phone: '9876543213', enrollmentDate: 'Jan 15, 2024' },
        { id: 5, name: 'Eshita Gupta', rollNo: 'CS-005', email: 'eshita.gupta@uni.edu', phone: '9876543214', enrollmentDate: 'Jan 15, 2024' },
        { id: 6, name: 'Faisal Ahmed', rollNo: 'CS-006', email: 'faisal.ahmed@uni.edu', phone: '9876543215', enrollmentDate: 'Jan 15, 2024' },
        { id: 7, name: 'Giti Sharma', rollNo: 'CS-007', email: 'giti.sharma@uni.edu', phone: '9876543216', enrollmentDate: 'Feb 10, 2024' },
        { id: 8, name: 'Harish Reddy', rollNo: 'CS-008', email: 'harish.reddy@uni.edu', phone: '9876543217', enrollmentDate: 'Feb 10, 2024' },
    ])

    const [searchTerm, setSearchTerm] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        rollNo: '',
        email: '',
        phone: '',
        enrollmentDate: '',
    })

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleAddClick = () => {
        setEditingId(null)
        setFormData({ name: '', rollNo: '', email: '', phone: '', enrollmentDate: '' })
        setShowForm(true)
    }

    const handleEditClick = (student) => {
        setEditingId(student.id)
        setFormData(student)
        setShowForm(true)
    }

    const handleDeleteClick = (id) => {
        setStudents(students.filter(student => student.id !== id))
    }

    const handleFormChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (editingId) {
            setStudents(students.map(student =>
                student.id === editingId ? { ...formData, id: editingId } : student
            ))
        } else {
            const newStudent = {
                ...formData,
                id: Math.max(...students.map(s => s.id), 0) + 1,
            }
            setStudents([...students, newStudent])
        }

        setShowForm(false)
        setFormData({ name: '', rollNo: '', email: '', phone: '', enrollmentDate: '' })
    }

    const handleCancel = () => {
        setShowForm(false)
        setEditingId(null)
        setFormData({ name: '', rollNo: '', email: '', phone: '', enrollmentDate: '' })
    }

    return (
        <div className="students-container">
            <Sidebar />

            <div className="students-main">
                <div className="students-navbar">
                    <h1 className="navbar-title">Students</h1>
                    <div className="navbar-user">
                        <span>Prof. Sarah Johnson</span>
                        <div className="user-avatar">SJ</div>
                    </div>
                </div>

                <div className="students-content">
                    <div className="content-header">
                        <h2>Student Management</h2>
                        <p className="content-subtitle">{students.length} students enrolled</p>
                    </div>

                    <div className="students-toolbar">
                        <div className="search-box">
                            <input
                                type="text"
                                placeholder="Search by name, roll number, or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            <span className="search-icon">🔍</span>
                        </div>
                        <button className="btn-primary" onClick={handleAddClick}>
                            + Add Student
                        </button>
                    </div>

                    {showForm && (
                        <div className="form-overlay" onClick={handleCancel}>
                            <div className="form-modal" onClick={(e) => e.stopPropagation()}>
                                <div className="form-header">
                                    <h3>{editingId ? 'Edit Student' : 'Add New Student'}</h3>
                                    <button className="close-btn" onClick={handleCancel}>✕</button>
                                </div>

                                <form onSubmit={handleSubmit} className="student-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleFormChange}
                                                required
                                                placeholder="Enter full name"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Roll Number</label>
                                            <input
                                                type="text"
                                                name="rollNo"
                                                value={formData.rollNo}
                                                onChange={handleFormChange}
                                                required
                                                placeholder="e.g., CS-001"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleFormChange}
                                                required
                                                placeholder="student@uni.edu"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleFormChange}
                                                placeholder="Phone number"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Enrollment Date</label>
                                            <input
                                                type="text"
                                                name="enrollmentDate"
                                                value={formData.enrollmentDate}
                                                onChange={handleFormChange}
                                                placeholder="e.g., Jan 15, 2024"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <button type="button" className="btn-secondary" onClick={handleCancel}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn-primary">
                                            {editingId ? 'Update Student' : 'Add Student'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    <div className="students-section">
                        <table className="students-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Roll Number</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Enrollment Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map(student => (
                                        <tr key={student.id}>
                                            <td>
                                                <div className="student-name">
                                                    <div className="student-avatar">
                                                        {student.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span>{student.name}</span>
                                                </div>
                                            </td>
                                            <td>{student.rollNo}</td>
                                            <td>{student.email}</td>
                                            <td>{student.phone}</td>
                                            <td>{student.enrollmentDate}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        className="btn-edit"
                                                        onClick={() => handleEditClick(student)}
                                                        title="Edit"
                                                    >
                                                        ✎
                                                    </button>
                                                    <button
                                                        className="btn-delete"
                                                        onClick={() => handleDeleteClick(student.id)}
                                                        title="Delete"
                                                    >
                                                        🗑
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="no-results">
                                            No students found. Try adjusting your search.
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