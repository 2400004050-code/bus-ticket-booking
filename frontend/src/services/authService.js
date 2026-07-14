import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function login(email, password) {
  const response = await apiClient.post('/auth/login', { email, password })
  return response.data
}

export async function register(data) {
  const response = await apiClient.post('/auth/register', data)
  return response.data
}

export async function logout() {
  const response = await apiClient.post('/auth/logout')
  return response.data
}

export async function forgotPassword(email) {
  const response = await apiClient.post('/auth/forgot-password', { email })
  return response.data
}

export default {
  login,
  register,
  logout,
  forgotPassword,
}
