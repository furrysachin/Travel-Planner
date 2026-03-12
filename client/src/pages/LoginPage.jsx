import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginThunk, registerThunk } from '../redux/slices/authSlice'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const dispatch = useDispatch()
  const auth = useSelector((s) => s.auth)

  const queryMode = params.get('mode')
  const [mode, setMode] = useState(queryMode === 'signup' ? 'register' : 'login') // login | register
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  useEffect(() => {
    if (queryMode === 'signup') setMode('register')
    if (queryMode === 'login') setMode('login')
  }, [queryMode])

  useEffect(() => {
    if (auth.token) {
      const to = location.state?.from || '/search'
      navigate(to, { replace: true })
    }
  }, [auth.token, location.state, navigate])

  const submit = async (e) => {
    e.preventDefault()
    if (mode === 'register') {
      dispatch(registerThunk(form))
      return
    }
    dispatch(loginThunk({ email: form.email, password: form.password }))
  }

  const loading = auth.status === 'loading'

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {mode === 'register' ? 'Create account' : 'Login'}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Saving itineraries requires an account.
        </p>

        {auth.error && (
          <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{auth.error}</div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
              <input name="name" value={form.name} onChange={onChange} className="input-field" placeholder="Your name" />
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <input name="email" type="email" value={form.email} onChange={onChange} className="input-field" placeholder="you@example.com" required />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <input name="password" type="password" value={form.password} onChange={onChange} className="input-field" placeholder="••••••••" required />
          </div>

          <button disabled={loading} className="btn-primary w-full">
            {auth.status === 'loading' ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Login'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={() => {
              const next = mode === 'login' ? 'register' : 'login'
              setMode(next)
              const p = new URLSearchParams(params)
              p.set('mode', next === 'register' ? 'signup' : 'login')
              setParams(p)
            }}
            className="font-semibold text-primary-700 hover:text-primary-800"
          >
            {mode === 'login' ? 'Create an account' : 'I already have an account'}
          </button>
          <Link to="/search" className="text-slate-600 hover:text-slate-900">Skip</Link>
        </div>
      </div>
    </div>
  )
}

