import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Cart from './Cart'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const isActive = (path) => location.pathname === path
  const [menuAbierto, setMenuAbierto] = useState(false)

  const user = JSON.parse(localStorage.getItem('user'))
  const isLoggedIn = !!localStorage.getItem('token')
  const isAdmin = user?.role === 'admin'

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav style={{
      background: '#1a1e1e', padding: '0 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '70px', boxShadow: '0 2px 16px rgba(0,0,0,0.3)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>

      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="17" stroke="#8aaab8" strokeWidth="1" />
          <text x="18" y="23" textAnchor="middle" fontFamily="Cormorant Garamond, serif"
            fontSize="16" fontWeight="600" fill="#8aaab8">R</text>
        </svg>
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '1' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: '700', letterSpacing: '4px', color: '#8aaab8' }}>ROSÉE</span>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '11px', fontWeight: '300', letterSpacing: '6px', color: '#7a8a8a' }}>LINGERIE</span>
        </span>
      </Link>

      {/* Links desktop */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }} className="nav-desktop">
        {[
          { path: '/', label: 'Inicio' },
          { path: '/products', label: 'Colección' },
          { path: '/about', label: 'Nosotras' },
        ].map(({ path, label }) => (
          <Link key={path} to={path} style={{
            color: isActive(path) ? '#8aaab8' : '#b0bec5',
            textDecoration: 'none',
            fontWeight: isActive(path) ? '700' : '400',
            fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
            padding: '6px 14px',
            borderBottom: isActive(path) ? '2px solid #8aaab8' : '2px solid transparent',
          }}>{label}</Link>
        ))}

        <div style={{ width: '1px', height: '24px', background: '#333', margin: '0 8px' }} />
        <Cart />
        {isLoggedIn ? (
          <button onClick={handleLogout} style={{
            background: 'none', border: '1px solid #8aaab8', color: '#8aaab8',
            cursor: 'pointer', fontSize: '12px', fontWeight: '700',
            letterSpacing: '2px', textTransform: 'uppercase', padding: '10px 20px', borderRadius: '2px'
          }}>Logout</button>
        ) : (
          <>
            <Link to="/login" style={{ color: '#b0bec5', textDecoration: 'none', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', padding: '6px 12px' }}>Ingresar</Link>
            <Link to="/register" style={{ background: '#8aaab8', color: '#1a1e1e', textDecoration: 'none', fontSize: '12px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', padding: '10px 20px', borderRadius: '2px' }}>Registrarse</Link>
          </>
        )}

        {isAdmin && (
          <>
            <div style={{ width: '1px', height: '24px', background: '#333', margin: '0 8px' }} />
            <Link to="/admin/products" style={{ color: '#6b7a7a', textDecoration: 'none', fontSize: '11px', padding: '6px 10px', borderRadius: '4px', border: '1px solid #3d4f4f', letterSpacing: '1px' }}>Admin</Link>
            <Link to="/admin/users" style={{ color: '#6b7a7a', textDecoration: 'none', fontSize: '11px', padding: '6px 10px', borderRadius: '4px', border: '1px solid #3d4f4f', letterSpacing: '1px' }}>Usuarios</Link>
          </>
        )}
      </div>

      {/* Botón hamburguesa */}
      <button onClick={() => setMenuAbierto(!menuAbierto)} className="nav-hamburger"
        style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', flexDirection: 'column', gap: '5px', padding: '4px' }}>
        <span style={{ width: '24px', height: '2px', background: '#8aaab8', display: 'block', transition: 'all 0.3s', transform: menuAbierto ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
        <span style={{ width: '24px', height: '2px', background: '#8aaab8', display: 'block', transition: 'all 0.3s', opacity: menuAbierto ? 0 : 1 }} />
        <span style={{ width: '24px', height: '2px', background: '#8aaab8', display: 'block', transition: 'all 0.3s', transform: menuAbierto ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
      </button>

      {/* Menú móvil */}
      {menuAbierto && (
        <div onMouseLeave={() => setMenuAbierto(false)} style={{
          position: 'absolute', top: '70px', left: 0, right: 0,
          background: '#1a1e1e', padding: '24px 32px',
          display: 'flex', flexDirection: 'column', gap: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)', zIndex: 99,
        }} className="nav-mobile-menu">
          {[
            { path: '/', label: 'Inicio' },
            { path: '/products', label: 'Colección' },
            { path: '/about', label: 'Nosotras' },
          ].map(({ path, label }) => (
            <Link key={path} to={path} onClick={() => setMenuAbierto(false)} style={{
              color: isActive(path) ? '#8aaab8' : '#b0bec5',
              textDecoration: 'none', fontSize: '14px',
              letterSpacing: '2px', textTransform: 'uppercase',
              fontWeight: isActive(path) ? '700' : '400',
              padding: '8px 0', borderBottom: '1px solid #2d3535'
            }}>{label}</Link>
          ))}
          {isLoggedIn ? (
            <button onClick={handleLogout} style={{
              background: 'none', border: 'none', color: '#8aaab8',
              cursor: 'pointer', fontSize: '14px', letterSpacing: '2px',
              textTransform: 'uppercase', textAlign: 'left', padding: '8px 0',
              borderBottom: '1px solid #2d3535'
            }}>Logout</button>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuAbierto(false)} style={{ color: '#b0bec5', textDecoration: 'none', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', padding: '8px 0', borderBottom: '1px solid #2d3535' }}>Ingresar</Link>
              <Link to="/register" onClick={() => setMenuAbierto(false)} style={{ color: '#b0bec5', textDecoration: 'none', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', padding: '8px 0', borderBottom: '1px solid #2d3535' }}>Registrarse</Link>
            </>
          )}
          {isAdmin && (
            <>
              <Link to="/admin/products" onClick={() => setMenuAbierto(false)} style={{ color: '#6b7a7a', textDecoration: 'none', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', padding: '8px 0', borderBottom: '1px solid #2d3535' }}>Admin Productos</Link>
              <Link to="/admin/users" onClick={() => setMenuAbierto(false)} style={{ color: '#6b7a7a', textDecoration: 'none', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', padding: '8px 0', borderBottom: '1px solid #2d3535' }}>Admin Usuarios</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar