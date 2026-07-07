import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (validate()) {
      alert('Login form is ready to submit!')
    }
  }

  return (
    <div className="loginPage">
      <div className="loginVisual">
        <div className="visualOverlay">
          <div className="busBadge">🚌</div>
          <h1>Bus Ticket Booking System</h1>
          <p>Book your trip quickly and safely</p>
          <div className="visualCard">
            <div className="visualCardTop">
              <span>Popular Route</span>
              <strong>Hanoi → Da Nang</strong>
            </div>
            <div className="visualCardBottom">
              <span>24/7 support</span>
              <span>Secure payment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="loginPanel">
        <div className="loginCard">
          <div className="logoWrap" aria-label="Bus booking logo">
            <div className="logoIcon">🚌</div>
          </div>

          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to continue your travel plans</p>

          <form onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {errors.email && <small>{errors.email}</small>}
            </label>

            <label className="field">
              <span>Password</span>
              <div className="passwordWrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="togglePassword"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <small>{errors.password}</small>}
            </label>

            <div className="optionsRow">
              <label className="checkboxLabel">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgotLink">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="primaryButton">
              Login
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button type="button" className="googleButton">
            <span className="googleIcon">G</span>
            Login with Google
          </button>

          <p className="registerText">
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
