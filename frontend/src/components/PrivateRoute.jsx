import { Navigate, Outlet } from 'react-router-dom'

export default function PrivateRoute() {
  const token = localStorage.getItem('token')

  // Simple check – later you can improve with context / real validation
  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
