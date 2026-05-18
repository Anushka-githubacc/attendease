import Sidebar from '../components/Sidebar'
import './StudentDashboard.css'
import studentDashboardBanner from '../assets/illustrations/student-dashboard-banner.svg'

export default function StudentDashboard(){
  const subjects = [
    { name: 'Data Structures', attendance: 92 },
    { name: 'Operating Systems', attendance: 88 },
    { name: 'Databases', attendance: 95 },
    { name: 'Software Engineering', attendance: 85 },
  ]

  const recent = [
    { id:1, date:'May 17, 2026', status:'Present' },
    { id:2, date:'May 16, 2026', status:'Absent' },
    { id:3, date:'May 15, 2026', status:'Present' },
  ]

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <header className="dashboard-navbar">
          <div className="navbar-left">
            <h1 className="navbar-title">Student Dashboard</h1>
            <p className="navbar-date">Welcome back — Track your attendance</p>
          </div>
          <div className="navbar-right">
            <div className="navbar-user">
              <div className="user-avatar">AK</div>
            </div>
          </div>
        </header>

        <main className="dashboard-content">
          <section className="student-banner">
            <img src={studentDashboardBanner} alt="banner" />
            <div className="banner-info">
              <h2>Your Attendance: <span>89%</span></h2>
              <button className="btn-primary">Mark Attendance</button>
            </div>
          </section>

          <section className="student-grid">
            <div className="subject-cards">
              {subjects.map((s, i)=> (
                <div className="subject-card" key={i}>
                  <h4>{s.name}</h4>
                  <div className="subject-att">{s.attendance}%</div>
                </div>
              ))}
            </div>

            <aside className="student-side">
              <div className="card">
                <h3>Upcoming Classes</h3>
                <ul>
                  <li>May 19 — Data Structures</li>
                  <li>May 20 — Databases</li>
                </ul>
              </div>

              <div className="card">
                <h3>Recent Attendance</h3>
                <ul>
                  {recent.map(r=> <li key={r.id}>{r.date} — {r.status}</li>)}
                </ul>
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  )
}
