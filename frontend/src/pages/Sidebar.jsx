import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { useSelector } from 'react-redux'

const NAV = [
  {
    to: '/',
    label: 'Home',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    to: '/problems',
    label: 'Problems',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    to: '/leaderboard',
    label: 'Ranks',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
]

const Sidebar = ({ open, onClose }) => {
  const location = useLocation()
  const { user } = useSelector((state) => state.auth)

  // Close panel on route change (desktop)
  useEffect(() => { onClose() }, [location.pathname])

  // Escape key closes desktop panel
  useEffect(() => {
    const handle = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [onClose])

  // Lock body scroll when desktop panel is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

        /* ── Desktop overlay ── */
        .sb-overlay {
          position: fixed; inset: 0; z-index: 200;
          background: transparent;
          backdrop-filter: blur(0px);
          transition: background 0.3s ease, backdrop-filter 0.3s ease;
          pointer-events: none;
          display: none;
        }
        @media (min-width: 768px) {
          .sb-overlay { display: block; }
          .sb-overlay.open {
            background: rgba(0,0,0,0.6);
            backdrop-filter: blur(3px);
            pointer-events: all;
          }
        }

        /* ── Desktop slide panel ── */
        .sb-panel {
          position: fixed; top: 0; left: 0; bottom: 0;
          width: 260px;
          background: #09090d;
          border-right: 1px solid #181b22;
          z-index: 201;
          display: none;
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform 0.3s cubic-bezier(.4,0,.2,1);
          font-family: 'DM Sans', sans-serif;
        }
        @media (min-width: 768px) {
          .sb-panel { display: flex; }
          .sb-panel.open { transform: translateX(0); }
        }

        /* ── Mobile bottom nav ── */
        .bottom-nav {
          display: flex;
          position: fixed; bottom: 0; left: 0; right: 0;
          height: 64px;
          background: #0d0d0d;
          border-top: 1px solid #1a1a1a;
          z-index: 300;
          padding: 0 8px;
          padding-bottom: env(safe-area-inset-bottom);
        }
        @media (min-width: 768px) {
          .bottom-nav { display: none; }
        }

        .bn-item {
          flex: 1;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 4px;
          text-decoration: none;
          color: #3d4455;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.3px;
          transition: color 0.15s;
          padding: 6px 0;
          border-radius: 12px;
          position: relative;
        }
        .bn-item.active {
          color: #ff4500;
        }
        .bn-item.active svg {
          filter: drop-shadow(0 0 6px rgba(255,69,0,0.5));
        }
        .bn-item:not(.active):hover { color: #8a94a6; }

        .bn-dot {
          position: absolute;
          top: 6px;
          width: 4px; height: 4px;
          border-radius: 50%;
          background: #ff4500;
          box-shadow: 0 0 6px rgba(255,69,0,0.7);
        }

        /* ── Desktop sidebar internals ── */
        .sb-close {
          background: transparent;
          border: 1px solid #181b22;
          border-radius: 8px;
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: #3d4455;
          transition: border-color 0.15s, color 0.15s;
          flex-shrink: 0;
        }
        .sb-close:hover { border-color: #ff4500; color: #ff4500; }

        .sb-nav-link {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px; border-radius: 10px;
          font-size: 0.85rem; font-weight: 600;
          color: #3d4455; text-decoration: none;
          transition: background 0.15s, color 0.15s;
          border: 1px solid transparent;
        }
        .sb-nav-link:hover { background: #111318; color: #c8d0dc; }
        .sb-nav-link.active {
          background: rgba(255,69,0,0.1);
          color: #ff4500;
          border-color: rgba(255,69,0,0.15);
        }
        .sb-nav-link.active svg { filter: drop-shadow(0 0 4px rgba(255,69,0,0.4)); }
      `}</style>

      {/* ── DESKTOP: backdrop + slide panel ── */}
      <div className={`sb-overlay ${open ? 'open' : ''}`} onClick={onClose} />

      <aside className={`sb-panel ${open ? 'open' : ''}`}>
        {/* Panel header */}
        <div style={{ padding: '16px 16px 14px', borderBottom: '1px solid #181b22', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg,#ff4500,#ff7043)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(255,69,0,0.3)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, fontSize: '1rem', color: '#fff', letterSpacing: '-0.3px' }}>
              git<span style={{ color: '#ff4500' }}>Code</span>
            </span>
          </div>
          <button className="sb-close" onClick={onClose} aria-label="Close sidebar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* User pill */}
        {user && (
          <div style={{ margin: '14px 12px 0', background: '#0e1016', border: '1px solid #181b22', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#ff4500,#ff7043)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.9rem', color: '#fff', flexShrink: 0 }}>
              {(user?.firstName?.[0] || user?.username?.[0] || 'U').toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.firstName || user.username}
              </p>
              <p style={{ margin: 0, fontSize: '0.68rem', color: '#2e333f', fontFamily: "'DM Mono', monospace", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.emailId || user?.email || ''}
              </p>
            </div>
          </div>
        )}

        {/* Nav links */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '16px 10px' }}>
          <p style={{ margin: '0 0 8px 10px', fontSize: '0.6rem', fontFamily: "'DM Mono', monospace", color: '#2e333f', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Navigation
          </p>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to}
              className={`sb-nav-link ${isActive(item.to) ? 'active' : ''}`}>
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Streak badge */}
        {user?.streak > 0 && (
          <div style={{ margin: '0 12px 16px', background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.2rem' }}>🔥</span>
            <div>
              <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 700, color: '#f97316' }}>{user.streak}-day streak</p>
              <p style={{ margin: 0, fontSize: '0.65rem', color: '#3d4455' }}>Keep it going!</p>
            </div>
          </div>
        )}
      </aside>

      {/* ── MOBILE: WhatsApp-style bottom nav bar ── */}
      <nav className="bottom-nav">
        {NAV.map((item) => (
          <Link key={item.to} to={item.to}
            className={`bn-item ${isActive(item.to) ? 'active' : ''}`}>
            {isActive(item.to) && <span className="bn-dot" />}
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  )
}

export default Sidebar