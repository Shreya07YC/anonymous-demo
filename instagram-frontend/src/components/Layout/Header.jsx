import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../store/authSlice'

const Header = ({ currentView, setCurrentView }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
  }

  const navItems = [
    { key: 'feed', label: 'Feed' },
    { key: 'create', label: 'Create Post' },
    { key: 'reports', label: 'Reports' },
    { key: 'abuse', label: 'Abuse Logs' },
  ]

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo" onClick={() => setCurrentView('feed')}>
          Anonymous App
        </h1>
        
        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`nav-button ${currentView === item.key ? 'active' : ''}`}
              onClick={() => setCurrentView(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="user-section">
          <span className="username">@{user?.username}</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header