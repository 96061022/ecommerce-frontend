import { useEffect, useState } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/productService'

const categorias = ['Corpiños', 'Bombachas', 'Conjuntos', 'Pijamas', 'Bodys', 'Otros']
const formInicial = { name: '', price: '', description: '', category: '', imageUrl: '' }

const label = { fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6b7a7a' }
const th = { padding: '14px 16px', textAlign: 'left', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }
const td = { padding: '14px 16px', borderBottom: '1px solid #eef0f0' }

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(formInicial)
  const [imageFile, setImageFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [editId, setEditId] = useState(null)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => { cargarProductos() }, [])

  const cargarProductos = async () => {
    const data = await getProducts()
    setProducts(Array.isArray(data) ? data : [])
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0])
  }

  const validar = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Obligatorio'
    if (!form.price) err.price = 'Obligatorio'
    else if (isNaN(form.price)) err.price = 'Debe ser un número'
    if (!form.description.trim()) err.description = 'Obligatorio'
    if (!form.category) err.category = 'Seleccioná una categoría'
    return err
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const erroresEncontrados = validar()
    if (Object.keys(erroresEncontrados).length > 0) { setErrors(erroresEncontrados); return }

    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('price', form.price)
    formData.append('description', form.description)
    formData.append('category', form.category)
    if (imageFile) formData.append('image', imageFile)
    if (form.imageUrl) formData.append('imageUrl', form.imageUrl)

    try {
      if (editId) {
        await updateProduct(editId, formData)
        setMensaje('✅ Producto actualizado!')
      } else {
        await createProduct(formData)
        setMensaje('✅ Producto creado!')
      }
      setForm(formInicial); setEditId(null); setImageFile(null); cargarProductos()
    } catch { setMensaje('❌ Error en la operación') }
  }

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price, description: p.description, category: p.category })
    setEditId(p._id); setMensaje(''); window.scrollTo(0, 0)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return
    try { await deleteProduct(id); setMensaje('✅ Producto eliminado!'); cargarProductos() }
    catch { setMensaje('❌ Error al eliminar') }
  }

  const inputStyle = (field) => ({
    display: 'block', width: '100%', padding: '10px 14px', marginTop: '6px',
    borderRadius: '2px', border: errors[field] ? '1px solid #c0392b' : '1px solid #c8d6d6',
    background: '#f9fbfb', fontSize: '14px', boxSizing: 'border-box'
  })

  return (
    <div style={{ padding: '40px 32px', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '6px' }}>Panel</p>
      <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '38px', fontWeight: '400', marginBottom: '8px' }}>Admin Productos</h1>
      <div style={{ width: '40px', height: '2px', background: '#8aaab8', marginBottom: '32px' }} />

      {mensaje && <p style={{ fontWeight: '600', color: '#3d4f4f', marginBottom: '16px' }}>{mensaje}</p>}

      {/* Formulario */}
      <div style={{ background: 'white', borderRadius: '4px', padding: '32px', marginBottom: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: '400', marginBottom: '24px' }}>
          {editId ? '✏️ Editar producto' : 'Nuevo producto'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={label}>Nombre</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre del producto" style={inputStyle('name')} />
              {errors.name && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.name}</span>}
            </div>
            <div>
              <label style={label}>Precio</label>
              <input name="price" value={form.price} onChange={handleChange} placeholder="Ej: 15000" type="number" style={inputStyle('price')} />
              {errors.price && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.price}</span>}
            </div>
            <div>
              <label style={label}>Imagen</label>
              <input type="file" accept="image/*" onChange={handleFileChange} style={{ ...inputStyle('image'), padding: '8px' }} />
            </div>
            <div>
              <label style={label}>O URL de imagen</label>
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange}
                placeholder="https://..." style={inputStyle('imageUrl')} />
            </div>
            <div>
              <label style={label}>Categoría</label>
              <select name="category" value={form.category} onChange={handleChange} style={inputStyle('category')}>
                <option value="">Seleccioná una categoría</option>
                {categorias.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              {errors.category && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.category}</span>}
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={label}>Descripción</label>
              <textarea name="description" value={form.description} onChange={handleChange}
                placeholder="Descripción del producto" rows={3}
                style={{ ...inputStyle('description'), resize: 'vertical' }} />
              {errors.description && <span style={{ color: '#c0392b', fontSize: '12px' }}>{errors.description}</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="submit" style={{
              padding: '12px 28px', background: '#1a1e1e', color: 'white',
              border: 'none', borderRadius: '2px', cursor: 'pointer',
              fontSize: '11px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase'
            }}>{editId ? 'Actualizar' : 'Crear producto'}</button>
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
              <th style={th}>Imagen</th>
              <th style={th}>Nombre</th>
              <th style={th}>Categoría</th>
              <th style={th}>Precio</th>
              <th style={th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} style={{ transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#f4f6f7'}
                onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                <td style={td}>
                  <img
                    src={product.image?.startsWith('http') ? product.image : product.image ? `http://localhost:3000/uploads/products/${product.image}` : 'https://via.placeholder.com/56'}
                    alt={product.name}
                    style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '2px' }} />
                </td>
                <td style={{ ...td, fontWeight: '500' }}>{product.name}</td>
                <td style={{ ...td, color: '#8aaab8', fontSize: '12px', letterSpacing: '1px' }}>{product.category}</td>
                <td style={{ ...td, fontWeight: '700', color: '#3d4f4f' }}>${product.price}</td>
                <td style={td}>
                  <button onClick={() => handleEdit(product)} style={{
                    marginRight: '8px', padding: '7px 14px', background: '#3d4f4f', color: 'white',
                    border: 'none', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', letterSpacing: '1px'
                  }}>✏️ Editar</button>
                  <button onClick={() => handleDelete(product._id)} style={{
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

export default AdminProducts