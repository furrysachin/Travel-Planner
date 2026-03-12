import { useSelector } from 'react-redux'

export function useAuth() {
  const auth = useSelector((s) => s.auth)
  return {
    token: auth.token,
    user: auth.user,
    isAuthenticated: Boolean(auth.token),
    role: auth.user?.role || 'user',
    status: auth.status,
    error: auth.error,
  }
}

