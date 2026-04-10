import { useState } from 'react'
import { loginUser } from '../services/userService'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [mensaje, setMensaje] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validar = () => {
    const err = {}
    if (!form.email.trim()) err.email = 'El email es obligatorio'
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Email inválido'
    if (!form.password.trim()) err.password = 'La contraseña es obligatoria'
    return err
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  const erroresEncontrados = validar()
  if (Object.keys(erroresEncontrados).length > 0) {
    setErrors(erroresEncontrados)
    return
  }

  const data = await loginUser(form.email, form.password)

  if (data.token) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    setMensaje(' Bienvenida de nuevo!')
    window.location.href = '/'
  } else {
    setMensaje('X ' + (data.message || 'Error al iniciar sesión'))
  }
}

  const inputStyle = (field) => ({
    display: 'block', width: '100%', padding: '12px 16px',
    marginTop: '6px', borderRadius: '2px',
    border: errors[field] ? '1px solid #c0392b' : '1px solid #c8d6d6',
    background: '#f9fbfb', fontSize: '14px',
    outline: 'none', boxSizing: 'border-box'
  })

  return (
    <div style={{
      minHeight: '80vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#f4f6f7', padding: '24px'
    }}>
      <div style={{
        background: 'white', borderRadius: '4px', padding: '48px',
        width: '100%', maxWidth: '420px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)'
      }}>
        <p style={{ textAlign: 'center', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '8px' }}>
          Bienvenida
        </p>
        <h2 style={{
          textAlign: 'center', marginBottom: '32px',
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '32px', fontWeight: '400', color: '#1a1e1e'
        }}>Iniciar sesión</h2>

        {mensaje && (
          <p style={{ textAlign: 'center', fontWeight: '600', color: '#3d4f4f', marginBottom: '16px' }}>
            {mensaje}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6b7a7a' }}>Email</label>
            <input name="email" value={form.email} onChange={handleChange}
              placeholder="tu@email.com" type="email" style={inputStyle('email')} />
            {errors.email && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.email}</span>}
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6b7a7a' }}>Contraseña</label>
            <input name="password" value={form.password} onChange={handleChange}
              placeholder="Tu contraseña" type="password" style={inputStyle('password')} />
            {errors.password && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.password}</span>}
          </div>

          <button type="submit" style={{
            width: '100%', padding: '14px',
            background: '#1a1e1e', color: 'white',
            border: 'none', borderRadius: '2px', cursor: 'pointer',
            fontSize: '12px', fontWeight: '700',
            letterSpacing: '2px', textTransform: 'uppercase'
          }}>
            Ingresar
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login