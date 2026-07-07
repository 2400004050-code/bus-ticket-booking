import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Register.css'

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required'
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters'
    }

    if (!formData.confirmPassword.trim()) {
      nextErrors.confirmPassword = 'Confirm password is required'
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.agreeTerms) {
      nextErrors.agreeTerms = 'You must agree to the terms'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (validate()) {
      alert('Registration form is ready to submit!')
    }
  }

  return (
    <div className="registerPage">
      <div className="registerVisual">
        <div className="visualOverlay">
          <div className="busBadge">🚌</div>
          <h1>Bus Ticket Booking System</h1>
          <p>Create your account to book tickets online quickly.</p>
          <div className="visualCard">
            <div className="visualCardTop">
              <span>Fast booking</span>
              <strong>100% secure</strong>
            </div>
            <div className="visualCardBottom">
              <span>24/7 support</span>
              <span>Live tracking</span>
            </div>
          </div>
        </div>
      </div>

      <div className="registerPanel">
        <div className="registerCard">
          <div className="logoWrap" aria-label="Bus booking logo">
            <div className="logoIcon">🚌</div>
          </div>

          <h2>Create Account</h2>
          <p className="subtitle">Join us and enjoy a smooth bus travel experience</p>

          <form onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span>Full Name</span>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.fullName && <small>{errors.fullName}</small>}
            </label>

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
              <span>Phone Number</span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
              {errors.phone && <small>{errors.phone}</small>}
            </label>

            <label className="field">
              <span>Password</span>
              <div className="passwordWrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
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

            <label className="field">
              <span>Confirm Password</span>
              <div className="passwordWrap">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="togglePassword"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
            </label>

            <label className="checkboxLabel">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <span>I agree to the Terms and Privacy Policy</span>
            </label>
            {errors.agreeTerms && <small className="checkboxError">{errors.agreeTerms}</small>}

            <button type="submit" className="primaryButton">
              Register
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button type="button" className="googleButton">
            <span className="googleIcon">G</span>
            Continue with Google
          </button>

          <p className="registerText">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
