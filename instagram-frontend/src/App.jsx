import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import Header from './components/Layout/Header'
import Feed from './components/Posts/Feed'
import CreatePost from './components/Posts/CreatePost'
import ReportsList from './components/Reports/ReportsList'
import AbuseLogs from './components/Abuse/AbuseLogs'
import './App.css'

export default function App() {
  const { isAuthenticated } = useSelector((state) => state.auth)
  const [authMode, setAuthMode] = useState('login') 
  const [currentView, setCurrentView] = useState('feed')

  useEffect(() => {
    if (!isAuthenticated) {
      setCurrentView('feed')
    }
  }, [isAuthenticated])

  const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'register' : 'login')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'feed':
        return <Feed />
      case 'create':
        return <CreatePost />
      case 'reports':
        return <ReportsList />
      case 'abuse':
        return <AbuseLogs />
      default:
        return <Feed />
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="app">
        {authMode === 'login' ? (
          <Login onToggleMode={toggleAuthMode} />
        ) : (
          <Register onToggleMode={toggleAuthMode} />
        )}
      </div>
    )
  }

  return (
    <div className="app">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {renderCurrentView()}
      </main>
    </div>
  )
}
