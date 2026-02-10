import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, clearError } from '../../store/authSlice'

const Register = ({ onToggleMode }) => {
  const dispatch = useDispatch()
  const { isLoading, error } = useSelector((state) => state.auth)
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }
    
    dispatch(clearError())
    const { confirmPassword, ...userData } = formData
    dispatch(registerUser(userData))
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Sign up for Anonymous App</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
          
          <button type="submit" disabled={isLoading} className="auth-button">
            {isLoading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>
        
        <p className="auth-toggle">
          Already have an account?{' '}
          <button onClick={onToggleMode} className="link-button">
            Login
          </button>
        </p>
      </div>
    </div>
  )
}

export default Register