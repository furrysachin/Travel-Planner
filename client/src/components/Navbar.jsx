import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import { searchApi } from '../services/api'
import { useDispatch } from 'react-redux'
import { logout } from '../redux/slices/authSlice'
import { useAuth } from '../hooks/useAuth'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated, user, role } = useAuth()
  const [q, setQ] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const boxRef = useRef(null)

  const isHome = location.pathname === '/'

  const links = useMemo(() => ([
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'How It Works', to: '/#how-it-works', sectionId: 'how-it-works' },
    { label: 'Contact Us', to: '/#contact', sectionId: 'contact' },
  ]), [])

  const onNavClick = (e, link) => {
    if (!link.sectionId) return
    e.preventDefault()
    if (!isHome) {
      navigate('/', { replace: false })
      setTimeout(() => scrollToId(link.sectionId), 50)
      return
    }
    scrollToId(link.sectionId)
  }

  const onSearch = (e) => {
    e.preventDefault()
    const query = q.trim()
    navigate(query ? `/search?destination=${encodeURIComponent(query)}` : '/search')
    setOpen(false)
  }

  useEffect(() => {
    const query = q.trim()
    if (!query) {
      setSuggestions([])
      setOpen(false)
      return
    }
    let cancelled = false
    setLoading(true)
    searchApi
      .suggestions(query)
      .then((data) => {
        if (cancelled) return
        setSuggestions(data.suggestions || [])
        setOpen(true)
      })
      .catch(() => {
        if (cancelled) return
        setSuggestions([])
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })
    return () => { cancelled = true }
  }, [q])

  useEffect(() => {
    const onClick = (e) => {
      if (!boxRef.current) return
      if (!boxRef.current.contains(e.target)) setOpen(false)
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-600 text-white shadow-sm">TP</span>
          <span className="hidden sm:block">Travel Planner</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={(e) => onNavClick(e, l)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                location.pathname === l.to ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <form onSubmit={onSearch} className="hidden items-center gap-2 sm:flex">
          <div ref={boxRef} className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search destination…"
              onFocus={() => suggestions.length > 0 && setOpen(true)}
              className="w-56 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>

            {open && (
              <div className="absolute mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <div className="px-4 py-2 text-xs font-semibold text-slate-500">
                  {loading ? 'Searching…' : 'Suggestions'}
                </div>
                <ul className="max-h-64 overflow-auto py-1">
                  {(suggestions.length ? suggestions : ['India', 'Thailand', 'France', 'Dubai', 'Japan', 'Vietnam', 'Italy', 'USA']).map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => {
                          setQ(s)
                          navigate(`/search?destination=${encodeURIComponent(s)}`)
                          setOpen(false)
                        }}
                        className="flex w-full items-center justify-between px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <span>{s}</span>
                        <span className="text-xs text-slate-400">↵</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800">
            Search
          </button>
        </form>

        <div className="hidden items-center gap-2 md:flex">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login?mode=login"
                state={{ from: location.pathname }}
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Login
              </Link>
              <Link
                to="/login?mode=signup"
                state={{ from: location.pathname }}
                className="rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/20 hover:bg-primary-700"
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <Link to="/saved" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                Saved
              </Link>
              {role === 'admin' && (
                <Link to="/admin/dashboard" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  dispatch(logout())
                  navigate('/', { replace: false })
                }}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Logout{user?.name ? ` (${user.name.split(' ')[0]})` : ''}
              </button>
            </>
          )}
        </div>

        <Link to="/search" className="inline-flex rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/20 hover:bg-primary-700 md:hidden">
          Plan Trip
        </Link>
      </div>
    </header>
  )
}

