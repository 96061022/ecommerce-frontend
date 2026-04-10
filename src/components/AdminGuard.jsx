import { Navigate } from 'react-router-dom'

function AdminGuard({ children }) {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user'))

  if (!token || user?.role !== 'admin') {
    return <Navigate to="/login" />
  }

  return children
}

export default AdminGuard