import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'
import { useNavigate } from 'react-router'
import authApi from '../api/authApi'

const AuthContext = createContext(null)
const SESSION_EXPIRED_KEY = 'auth:session-expired-message'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('loading')
  const [sessionMessage, setSessionMessage] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_EXPIRED_KEY) || ''
    } catch {
      return ''
    }
  })
  const navigate = useNavigate()

  const clearSessionMessage = () => {
    setSessionMessage('')
    try {
      sessionStorage.removeItem(SESSION_EXPIRED_KEY)
    } catch {
      // ignore storage errors
    }
  }

  useEffect(() => {
    let active = true

    const restoreSession = async () => {
      try {
        const response = await authApi.getCurrentUser(false)
        if (!active) return

        const currentUser =
          response.data?.user || response.data || response.user

        setUser(currentUser)
        setStatus('authenticated')
        clearSessionMessage()
      } catch (err) {
        if (!active) return

        setUser(null)
        setStatus('guest')

        const statusCode = err?.response?.status ?? err?.status
        if (statusCode === 401 || statusCode === 403) {
          const msg = 'Session expired. Please log in again.'
          setSessionMessage(msg)
          try {
            sessionStorage.setItem(SESSION_EXPIRED_KEY, msg)
          } catch {
            // ignore storage errors
          }
        }
      }
    }

    restoreSession()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const handleSessionExpired = () => {
      const msg = 'Session expired. Please log in again.'
      setUser(null)
      setStatus('guest')
      setSessionMessage(msg)
      try {
        sessionStorage.setItem(SESSION_EXPIRED_KEY, msg)
      } catch {
        // ignore storage errors
      }

      navigate('/login', {
        replace: true,
        state: { message: msg },
      })
    }

    window.addEventListener('auth:session-expired', handleSessionExpired)
    return () => {
      window.removeEventListener('auth:session-expired', handleSessionExpired)
    }
  }, [navigate])

  const register = async (userData) => {
    return await authApi.register(userData)
  }

  const login = async (credentials) => {
    const response = await authApi.login(credentials)

    const currentUser =
      response.data?.user || response.data || response.user

    setUser(currentUser)
    setStatus('authenticated')
    clearSessionMessage()

    return response
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      setUser(null)
      setStatus('guest')
      clearSessionMessage()
    }
  }

  const reloadUser = async () => {
    const response = await authApi.getCurrentUser(false)

    const currentUser =
      response.data?.user || response.data || response.user

    setUser(currentUser)
    setStatus('authenticated')
    clearSessionMessage()

    return currentUser
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        sessionMessage,
        clearSessionMessage,
        register,
        login,
        logout,
        reloadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}