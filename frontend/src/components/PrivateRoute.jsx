import { Navigate, Outlet } from 'react-router-dom'

export default function PrivateRoute() {
  const token = localStorage.getItem('token')

  // TEMPORARY: Allow access even without token while we develop
  // Later we will make it strict again
  if (!token) {
    // You can uncomment the next line when you want real protection
    // return <Navigate to="/login" replace />
  }

  return <Outlet />
}