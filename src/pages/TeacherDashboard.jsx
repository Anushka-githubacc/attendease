import Sidebar from '../components/Sidebar'
import './TeacherDashboard.css'

export default function TeacherDashboard(){
  const classes = [
    { id:1, name:'CS-101', time:'09:00 AM' },
    { id:2, name:'CS-205', time:'11:00 AM' },
  ]

  const students = [
    { id:1, name:'Aditya Kumar', roll:'CS-001', status:'Present' },
    { id:2, name:'Chloe Patel', roll:'CS-003', status:'Absent' },
  ]

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <header className="dashboard-navbar">
          <div className="navbar-left">
            <h1 className="navbar-title">Teacher Dashboard</h1>
            <p className="navbar-date">Manage class attendance and schedules</p>
          </div>
          <div className="navbar-right"><div className="user-avatar">TS</div></div>
        </header>

        <main className="dashboard-content">
          <section className="teacher-grid">
            <div className="classes-panel card">
              <h3>Today's Classes</h3>
              <ul>
                {classes.map(c=> <li key={c.id}>{c.name} — {c.time}</li>)}
              </ul>
            </div>

            <div className="attendance-panel card">
              <h3>Mark Attendance</h3>
              <table className="students-table">
                <thead><tr><th>Name</th><th>Roll</th><th>Status</th></tr></thead>
                <tbody>
                  {students.map(s=> (
                    <tr key={s.id}><td>{s.name}</td><td>{s.roll}</td><td>{s.status}</td></tr>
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
