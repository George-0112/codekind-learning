import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Play,
  Search,
  ShieldCheck,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'
import './App.css'

const lessons = [
  { id: 1, title: 'Your first JavaScript program', category: 'JavaScript', progress: 100, duration: '18 min', status: 'Complete' },
  { id: 2, title: 'Variables and data types', category: 'JavaScript', progress: 72, duration: '24 min', status: 'In progress' },
  { id: 3, title: 'Functions that make sense', category: 'JavaScript', progress: 0, duration: '32 min', status: 'Up next' },
  { id: 4, title: 'Arrays and objects', category: 'JavaScript', progress: 0, duration: '28 min', status: 'Locked' },
]

const students = [
  { name: 'Maya Chen', initials: 'MC', level: 'Beginner', progress: 86, status: 'Active' },
  { name: 'Leo Martins', initials: 'LM', level: 'Beginner', progress: 64, status: 'Active' },
  { name: 'Aisha Bello', initials: 'AB', level: 'Intermediate', progress: 92, status: 'Top student' },
  { name: 'Noah Wilson', initials: 'NW', level: 'Beginner', progress: 41, status: 'Needs help' },
]

function readSession() {
  try {
    return JSON.parse(localStorage.getItem('codeacademy-session'))
  } catch {
    return null
  }
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('register')
  const [role, setRole] = useState('student')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.email || !form.password || (mode === 'register' && !form.name)) {
      setError('Please complete all fields.')
      return
    }
    setError('')
    onAuth({
      name: mode === 'register' ? form.name : 'Alex Morgan',
      email: form.email,
      role: mode === 'register' ? role : 'student',
      initials: (mode === 'register' ? form.name : 'Alex Morgan').split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
    })
  }

  return (
    <main className="auth-page">
      <section className="auth-story">
        <div className="brand brand-light">
          <span className="brand-mark"><Code2 size={21} /></span>
          <span>Code<span>Kind</span></span>
        </div>
        <div className="story-copy">
          <span className="eyebrow">Learn. Build. Belong.</span>
          <h1>Turn curiosity into <em>code.</em></h1>
          <p>Friendly, practical classes designed to help you build real skills one small win at a time.</p>
        </div>
        <div className="story-proof">
          <div className="proof-avatars">
            <span>MC</span><span>LM</span><span>AB</span><span>+24</span>
          </div>
          <div>
            <div className="proof-stars">★★★★★</div>
            <strong>4.9 from 128 learners</strong>
          </div>
        </div>
        <div className="story-orb orb-one" />
        <div className="story-orb orb-two" />
      </section>

      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-tabs" role="tablist">
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Create account</button>
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign in</button>
          </div>

          <div className="form-heading">
            <h2>{mode === 'register' ? 'Start learning today' : 'Welcome back'}</h2>
            <p>{mode === 'register' ? 'Create your account in less than a minute.' : 'Continue your learning journey.'}</p>
          </div>

          {mode === 'register' && (
            <div className="role-picker">
              <button className={role === 'student' ? 'active' : ''} onClick={() => setRole('student')}>
                <BookOpen size={18} /><span><strong>Student</strong><small>Learn and practice</small></span>
              </button>
              <button className={role === 'admin' ? 'active' : ''} onClick={() => setRole('admin')}>
                <ShieldCheck size={18} /><span><strong>Admin</strong><small>Teach and manage</small></span>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <label>
                Full name
                <input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" />
              </label>
            )}
            <label>
              Email address
              <input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            </label>
            <label>
              Password
              <input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="primary-button" type="submit">
              {mode === 'register' ? 'Create account' : 'Sign in'} <ChevronRight size={17} />
            </button>
          </form>
          <p className="auth-note">By continuing, you agree to our Terms and Privacy Policy.</p>
        </div>
      </section>
    </main>
  )
}

function Sidebar({ active, setActive, user, open, setOpen }) {
  const items = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'lessons', label: 'My lessons', icon: BookOpen },
    { id: 'challenges', label: 'Challenges', icon: Code2 },
    { id: 'community', label: 'Community', icon: MessageCircle },
  ]
  if (user.role === 'admin') items.push({ id: 'students', label: 'Students', icon: Users })

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Code2 size={20} /></span>
          <span>Code<span>Kind</span></span>
        </div>
        <nav>
          <p className="nav-label">Workspace</p>
          {items.map(({ id, label, icon: Icon }) => (
            <button key={id} className={active === id ? 'active' : ''} onClick={() => { setActive(id); setOpen(false) }}>
              <Icon size={19} /><span>{label}</span>
              {id === 'challenges' && <b>3</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="streak-card">
            <span className="streak-icon"><Flame size={17} /></span>
            <div><strong>7 day streak</strong><small>Keep it going!</small></div>
          </div>
        </div>
      </aside>
    </>
  )
}

function ProgressRing({ value, size = 72 }) {
  const radius = 30
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference
  return (
    <div className="progress-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={radius} className="ring-track" />
        <circle cx="36" cy="36" r={radius} className="ring-value" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <strong>{value}%</strong>
    </div>
  )
}

function Overview({ user, setActive }) {
  if (user.role === 'admin') return <AdminOverview setActive={setActive} />
  return (
    <div className="dashboard">
      <div className="welcome-row">
        <div>
          <p className="today">MONDAY, DECEMBER 14</p>
          <h1>Good morning, {user.name.split(' ')[0]} <span>👋</span></h1>
          <p>Ready to learn something new today?</p>
        </div>
        <button className="continue-button" onClick={() => setActive('lessons')}><Play size={16} fill="currentColor" /> Continue learning</button>
      </div>

      <div className="stats-grid">
        <article className="stat-card progress-stat">
          <div className="stat-heading"><span>Course progress</span><BarChart3 size={18} /></div>
          <div className="progress-content"><ProgressRing value={42} /><div><strong>42%</strong><span>6 of 14 lessons</span></div></div>
        </article>
        <article className="stat-card">
          <div className="stat-heading"><span>Learning streak</span><Flame size={18} /></div>
          <div className="big-stat"><strong>7</strong><span>days</span></div>
          <p className="stat-change gold">Best streak: 12 days</p>
        </article>
        <article className="stat-card">
          <div className="stat-heading"><span>Badges earned</span><Award size={18} /></div>
          <div className="big-stat"><strong>4</strong><span>badges</span></div>
          <p className="stat-change">Next: Code Explorer</p>
        </article>
      </div>

      <div className="content-grid">
        <section className="panel current-course">
          <div className="panel-heading"><div><span className="panel-kicker">CONTINUE WHERE YOU LEFT OFF</span><h2>JavaScript Foundations</h2></div><button onClick={() => setActive('lessons')}>View course <ChevronRight size={16} /></button></div>
          <div className="lesson-feature">
            <div className="lesson-art"><span>&lt;/&gt;</span></div>
            <div className="lesson-feature-copy">
              <span className="lesson-number">LESSON 2 OF 14</span>
              <h3>Variables and data types</h3>
              <p>Learn how to store, name, and use information in JavaScript.</p>
              <div className="mini-progress"><span><i style={{ width: '72%' }} /></span><b>72%</b></div>
            </div>
            <button className="round-play" aria-label="Continue lesson" onClick={() => setActive('lessons')}><Play size={18} fill="currentColor" /></button>
          </div>
        </section>

        <section className="panel badges-panel">
          <div className="panel-heading"><h2>Recent badges</h2><button onClick={() => setActive('lessons')}>See all</button></div>
          <div className="badges-row">
            <div className="badge-item"><span className="badge-medal gold"><Zap size={22} /></span><strong>Quick Starter</strong></div>
            <div className="badge-item"><span className="badge-medal rose"><Code2 size={22} /></span><strong>First Code</strong></div>
            <div className="badge-item"><span className="badge-medal cream"><Award size={22} /></span><strong>On a Roll</strong></div>
          </div>
        </section>
      </div>
    </div>
  )
}

function Lessons({ setActive }) {
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem('codeacademy-completed') || '[1]'))

  function complete(id) {
    const next = [...new Set([...completed, id])]
    setCompleted(next)
    localStorage.setItem('codeacademy-completed', JSON.stringify(next))
  }

  return (
    <div className="dashboard inner-page">
      <div className="page-heading"><div><p className="today">YOUR LEARNING PATH</p><h1>JavaScript Foundations</h1></div><button className="outline-button" onClick={() => setActive('challenges')}>Open practice <ChevronRight size={16} /></button></div>
      <div className="course-layout">
        <section className="lesson-list panel">
          <div className="panel-heading"><h2>Course lessons</h2><span>6 of 14 complete</span></div>
          {lessons.map((lesson, index) => {
            const isComplete = completed.includes(lesson.id)
            return (
              <button className={`lesson-row ${index === 1 ? 'selected' : ''}`} key={lesson.id} onClick={() => complete(lesson.id)}>
                <span className={`lesson-state ${isComplete ? 'done' : ''}`}>{isComplete ? <Check size={16} /> : index + 1}</span>
                <span className="lesson-row-copy"><small>{lesson.category} • {lesson.duration}</small><strong>{lesson.title}</strong></span>
                {lesson.progress > 0 && <span className="lesson-percent">{isComplete ? '100%' : `${lesson.progress}%`}</span>}
                <ChevronRight size={17} />
              </button>
            )
          })}
        </section>
        <aside className="lesson-side">
          <div className="panel course-summary">
            <div className="summary-art"><Code2 size={32} /></div>
            <h3>JavaScript Foundations</h3>
            <p>From your first line of code to building useful programs.</p>
            <div className="summary-progress"><span><i style={{ width: '42%' }} /></span><b>42%</b></div>
          </div>
          <div className="panel next-badge">
            <span className="badge-medal gold"><Trophy size={22} /></span>
            <div><small>NEXT BADGE</small><strong>Code Explorer</strong><p>Complete 2 more lessons</p></div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Challenges() {
  const [answer, setAnswer] = useState('console.log')
  const [submitted, setSubmitted] = useState(false)
  const success = answer.toLowerCase().includes('console.log') && answer.toLowerCase().includes('hello')

  return (
    <div className="dashboard inner-page">
      <div className="page-heading"><div><p className="today">PRACTICE LAB</p><h1>Quick challenges</h1></div><span className="xp-pill">+25 XP available</span></div>
      <div className="challenge-layout">
        <section className="challenge-card panel">
          <div className="challenge-top"><span>CHALLENGE 1</span><b>Easy</b></div>
          <h2>Say hello to the console</h2>
          <p>Write JavaScript that displays <code>Hello, CodeKind!</code> in the console.</p>
          <div className="code-editor">
            <div className="editor-bar"><span /><span /><span /><b>challenge.js</b></div>
            <textarea value={answer} onChange={(e) => { setAnswer(e.target.value); setSubmitted(false) }} spellCheck="false" />
          </div>
          <button className="primary-button wide" onClick={() => setSubmitted(true)}>Run solution <Play size={16} fill="currentColor" /></button>
          {submitted && <div className={`result ${success ? 'success' : 'error'}`}>{success ? <><Check size={18} /> Perfect! Challenge complete. +25 XP</> : <>Not quite. Try using console.log().</>}</div>}
        </section>
        <aside className="challenge-side">
          <div className="panel hint-card"><span className="hint-icon"><Zap size={19} /></span><div><h3>Need a hint?</h3><p>Use <code>console.log()</code> and put your message inside quotes.</p></div></div>
          <div className="panel challenge-list">
            <h3>Today's practice</h3>
            <div><span className="done"><Check size={14} /></span><p><strong>Console basics</strong><small>Completed</small></p></div>
            <div><span className="current">2</span><p><strong>Variables</strong><small>In progress</small></p></div>
            <div><span>3</span><p><strong>Data types</strong><small>3 min</small></p></div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Community() {
  const [posts, setPosts] = useState([
    { id: 1, author: 'Maya Chen', initials: 'MC', time: '12 min ago', title: 'What was your “aha” moment with functions?', body: 'I just understood how parameters make a function reusable. It finally clicked when I tried to write a greeting function!', likes: 18, replies: 6, tag: 'JavaScript' },
    { id: 2, author: 'Leo Martins', initials: 'LM', time: '38 min ago', title: 'Stuck on the variables challenge', body: 'Can anyone explain the difference between let and const in simple terms?', likes: 9, replies: 11, tag: 'Help' },
  ])
  const [text, setText] = useState('')

  function addPost() {
    if (!text.trim()) return
    setPosts([{ id: Date.now(), author: 'Alex Morgan', initials: 'AM', time: 'Just now', title: text, body: 'Shared with the CodeKind community.', likes: 0, replies: 0, tag: 'Discussion' }, ...posts])
    setText('')
  }

  return (
    <div className="dashboard inner-page">
      <div className="page-heading"><div><p className="today">LEARN TOGETHER</p><h1>Community</h1></div><span className="online-pill"><i /> 24 learners online</span></div>
      <div className="community-layout">
        <section>
          <div className="post-composer panel">
            <div className="composer-avatar">AM</div>
            <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addPost()} placeholder="Ask a question or share a win..." />
            <button onClick={addPost}>Post</button>
          </div>
          {posts.map((post) => (
            <article className="post-card panel" key={post.id}>
              <div className="post-author"><span>{post.initials}</span><div><strong>{post.author}</strong><small>{post.time}</small></div><b>{post.tag}</b></div>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <div className="post-actions"><button>♡ <span>{post.likes}</span></button><button><MessageCircle size={16} /> <span>{post.replies} replies</span></button></div>
            </article>
          ))}
        </section>
        <aside className="panel topics-panel">
          <h3>Popular topics</h3>
          {['JavaScript', 'HTML & CSS', 'Career tips', 'Study group'].map((topic, i) => <button key={topic}><span>#{i + 1}</span><strong>{topic}</strong><ChevronRight size={15} /></button>)}
        </aside>
      </div>
    </div>
  )
}

function AdminOverview({ setActive }) {
  return (
    <div className="dashboard inner-page">
      <div className="page-heading"><div><p className="today">ADMIN WORKSPACE</p><h1>Good morning, Alex</h1></div><button className="continue-button" onClick={() => setActive('students')}><Users size={16} /> Manage students</button></div>
      <div className="stats-grid admin-stats">
        <article className="stat-card"><div className="stat-heading"><span>Total students</span><Users size={18} /></div><div className="big-stat"><strong>128</strong></div><p className="stat-change gold">+12 this month</p></article>
        <article className="stat-card"><div className="stat-heading"><span>Active today</span><Zap size={18} /></div><div className="big-stat"><strong>46</strong></div><p className="stat-change">36% of students</p></article>
        <article className="stat-card"><div className="stat-heading"><span>Avg. completion</span><Trophy size={18} /></div><div className="big-stat"><strong>68%</strong></div><p className="stat-change gold">+6% this week</p></article>
      </div>
      <section className="panel activity-panel">
        <div className="panel-heading"><h2>Student activity</h2><button>View report</button></div>
        <div className="activity-bars">{[55, 68, 48, 82, 71, 91, 76].map((height, i) => <div key={i}><span style={{ height: `${height}%` }} /><small>{['M','T','W','T','F','S','S'][i]}</small></div>)}</div>
      </section>
    </div>
  )
}

function Students() {
  return (
    <div className="dashboard inner-page">
      <div className="page-heading"><div><p className="today">STUDENT MANAGEMENT</p><h1>Students</h1></div><button className="continue-button"><Users size={16} /> Invite student</button></div>
      <section className="panel students-table">
        <div className="table-tools"><div className="search-box"><Search size={17} /><input placeholder="Search students" /></div><button>All levels <ChevronRight size={15} /></button></div>
        <div className="table-head"><span>Student</span><span>Level</span><span>Progress</span><span>Status</span><span /></div>
        {students.map((student) => (
          <div className="table-row" key={student.name}>
            <div className="student-name"><span>{student.initials}</span><strong>{student.name}</strong></div>
            <span>{student.level}</span>
            <div className="table-progress"><span><i style={{ width: `${student.progress}%` }} /></span><b>{student.progress}%</b></div>
            <span className={`status ${student.status === 'Needs help' ? 'warn' : ''}`}>{student.status}</span>
            <button><ChevronRight size={16} /></button>
          </div>
        ))}
      </section>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(() => readSession())
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (user) localStorage.setItem('codeacademy-session', JSON.stringify(user))
  }, [user])

  function logout() {
    localStorage.removeItem('codeacademy-session')
    setUser(null)
  }

  const page = useMemo(() => {
    if (active === 'lessons') return <Lessons setActive={setActive} />
    if (active === 'challenges') return <Challenges />
    if (active === 'community') return <Community />
    if (active === 'students' && user?.role === 'admin') return <Students />
    return <Overview user={user} setActive={setActive} />
  }, [active, user])

  if (!user) return <AuthScreen onAuth={setUser} />

  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} user={user} open={menuOpen} setOpen={setMenuOpen} />
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="topbar-search"><Search size={17} /><input placeholder="Search lessons, challenges..." /></div>
          <div className="topbar-actions"><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="profile"><span>{user.initials || 'AM'}</span><div><strong>{user.name}</strong><small>{user.role === 'admin' ? 'Administrator' : 'Student'}</small></div></div><button className="logout-button" onClick={logout} title="Log out"><LogOut size={17} /></button></div>
        </header>
        {page}
      </main>
    </div>
  )
}

export default App
