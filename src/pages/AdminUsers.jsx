import { useEffect, useState } from 'react'
import { getUsers, createUser, updateUser, deleteUser } from '../services/userService'

const formInicial = { name: '', email: '', password: '' }
const labelStyle = { fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6b7a7a' }
const th = { padding: '14px 16px', textAlign: 'left', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }
const td = { padding: '14px 16px', borderBottom: '1px solid #eef0f0' }

function AdminUsers() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState(formInicial)
  const [errors, setErrors] = useState({})
  const [editId, setEditId] = useState(null)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => { cargarUsuarios() }, [])

  const cargarUsuarios = async () => {
    const data = await getUsers()
    setUsers(Array.isArray(data) ? data : [])
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validar = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Obligatorio'
    if (!form.email.trim()) err.email = 'Obligatorio'
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Email inválido'
    if (!form.password.trim()) err.password = 'Obligatorio'
    return err
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const erroresEncontrados = validar()
    if (Object.keys(erroresEncontrados).length > 0) { setErrors(erroresEncontrados); return }
    try {
      if (editId) { await updateUser(editId, form); setMensaje('✅ Usuario actualizado!') }
      else { await createUser(form); setMensaje('✅ Usuario creado!') }
      setForm(formInicial); setEditId(null); cargarUsuarios()
    } catch { setMensaje('❌ Error en la operación') }
  }

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, password: user.password })
    setEditId(user._id); setMensaje(''); window.scrollTo(0, 0)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este usuario?')) return
    try { await deleteUser(id); setMensaje('✅ Usuario eliminado!'); cargarUsuarios() }
    catch { setMensaje('❌ Error al eliminar') }
  }

  const inputStyle = (field) => ({
    display: 'block', width: '100%', padding: '10px 14px', marginTop: '6px',
    borderRadius: '2px', border: errors[field] ? '1px solid #c0392b' : '1px solid #c8d6d6',
    background: '#f9fbfb', fontSize: '14px', boxSizing: 'border-box'
  })

  return (
    <div style={{ padding: '40px 32px', maxWidth: '900px', margin: '0 auto' }}>
      <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '6px' }}>Panel</p>
      <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '38px', fontWeight: '400', marginBottom: '8px' }}>Admin Usuarios</h1>
      <div style={{ width: '40px', height: '2px', background: '#8aaab8', marginBottom: '32px' }} />

      {mensaje && <p style={{ fontWeight: '600', color: '#3d4f4f', marginBottom: '16px' }}>{mensaje}</p>}

      {/* Formulario */}
      <div style={{ background: 'white', borderRadius: '4px', padding: '32px', marginBottom: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: '400', marginBottom: '24px' }}>
          {editId ? '✏️ Editar usuario' : ' Nuevo usuario'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={labelStyle}>Nombre</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre completo" style={inputStyle('name')} />
              {errors.name && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.name}</span>}
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input name="email" value={form.email} onChange={handleChange} placeholder="email@ejemplo.com" style={inputStyle('email')} />
              {errors.email && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.email}</span>}
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Contraseña</label>
              <input name="password" value={form.password} onChange={handleChange} placeholder="Contraseña" type="password" style={inputStyle('password')} />
              {errors.password && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.password}</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="submit" style={{
              padding: '12px 28px', background: '#1a1e1e', color: 'white',
              border: 'none', borderRadius: '2px', cursor: 'pointer',
              fontSize: '11px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase'
            }}>{editId ? 'Actualizar' : 'Crear usuario'}</button>
            {editId && (
              <button type="button" onClick={() => { setEditId(null); setForm(formInicial) }} style={{
                padding: '12px 28px', background: '#7a8a8a', color: 'white',
                border: 'none', borderRadius: '2px', cursor: 'pointer',
                fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase'
              }}>Cancelar</button>
            )}
          </div>
        </form>
      </div>

      {/* Tabla */}
      <div style={{ background: 'white', borderRadius: '4px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#1a1e1e', color: '#8aaab8' }}>
              <th style={th}>Nombre</th>
              <th style={th}>Email</th>
              <th style={th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}
                onMouseEnter={e => e.currentTarget.style.background = '#f4f6f7'}
                onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                <td style={{ ...td, fontWeight: '500' }}>{user.name}</td>
                <td style={{ ...td, color: '#6b7a7a' }}>{user.email}</td>
                <td style={td}>
                  <button onClick={() => handleEdit(user)} style={{
                    marginRight: '8px', padding: '7px 14px', background: '#3d4f4f', color: 'white',
                    border: 'none', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', letterSpacing: '1px'
                  }}>✏️ Editar</button>
                  <button onClick={() => handleDelete(user._id)} style={{
                    padding: '7px 14px', background: '#7a8a8a', color: 'white',
                    border: 'none', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', letterSpacing: '1px'
                  }}>🗑️ Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUsers