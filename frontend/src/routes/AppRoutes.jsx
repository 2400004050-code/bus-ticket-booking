import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import ClientLayout from '../layouts/ClientLayout'
import Login from '../pages/Auth/Login/Login'
import Register from '../pages/Auth/Register/Register'

function PageShell({ title, description, actionLabel, actionTo }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '24px' }}>
      <div style={{ maxWidth: '480px', width: '100%', background: '#fff', borderRadius: '24px', padding: '32px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '10px', color: '#0f172a' }}>{title}</h1>
        <p style={{ color: '#64748b', marginBottom: '20px' }}>{description}</p>
        {actionTo && (
          <Link to={actionTo} style={{ display: 'inline-block', padding: '12px 18px', background: '#2563eb', color: '#fff', textDecoration: 'none', borderRadius: '999px', fontWeight: 700 }}>
            {actionLabel}
          </Link>
        )}
      </div>
    </div>
  )
}

function HomePage() {
  return (
    <ClientLayout>
      <PageShell
        title="Home"
        description="Welcome to the Bus Ticket Booking System."
        actionLabel="Go to Login"
        actionTo="/login"
      />
    </ClientLayout>
  )
}

function ForgotPasswordPage() {
  return (
    <ClientLayout>
      <PageShell
        title="Forgot Password"
        description="Reset your password to continue booking tickets."
        actionLabel="Back to Login"
        actionTo="/login"
      />
    </ClientLayout>
  )
}

function ProfilePage() {
  return (
    <ClientLayout>
      <PageShell
        title="Profile"
        description="Your account information will appear here."
        actionLabel="Back to Home"
        actionTo="/"
      />
    </ClientLayout>
  )
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
