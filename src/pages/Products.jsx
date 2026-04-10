import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProducts } from '../services/productService'
import { useOrder } from '../context/OrderContext'

const categorias = ['Todas', 'Corpiños', 'Bombachas', 'Conjuntos', 'Pijamas', 'Bodys', 'Otros']

function Products() {
  const [products, setProducts] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [loading, setLoading] = useState(true)
  const [categoria, setCategoria] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')
  const navigate = useNavigate()
  const { addItemToCart } = useOrder()

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data)
      setFiltrados(data)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    let resultado = products
    if (categoria !== 'Todas') {
      resultado = resultado.filter(p => p.category === categoria)
    }
    if (busqueda.trim()) {
      resultado = resultado.filter(p =>
        p.name.toLowerCase().includes(busqueda.toLowerCase())
      )
    }
    setFiltrados(resultado)
  }, [categoria, busqueda, products])

  if (loading) return (
    <div style={{ textAlign: 'center', marginTop: '80px', fontSize: '18px', color: '#6b7a7a' }}>
      Cargando colección...
    </div>
  )

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #1a1e1e 0%, #3d4f4f 100%)',
        color: 'white', textAlign: 'center', padding: '56px 24px',
      }}>
        <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '12px' }}>
          Explorar
        </p>
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '42px', fontWeight: '300' }}>
          Nuestra Colección
        </h1>
      </div>

      <div style={{ padding: '48px 32px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap', alignItems: 'center' }}>
          <input type="text" placeholder="Buscar producto..."
            value={busqueda} onChange={e => setBusqueda(e.target.value)}
            style={{
              padding: '10px 16px', borderRadius: '2px',
              border: '1px solid #c8d6d6', fontSize: '14px',
              background: '#f9fbfb', width: '220px', outline: 'none'
            }}
          />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categorias.map(cat => (
              <button key={cat} onClick={() => setCategoria(cat)} style={{
                padding: '8px 18px', borderRadius: '2px', cursor: 'pointer',
                fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase',
                fontWeight: categoria === cat ? '700' : '400',
                background: categoria === cat ? '#1a1e1e' : 'white',
                color: categoria === cat ? 'white' : '#6b7a7a',
                border: categoria === cat ? '1px solid #1a1e1e' : '1px solid #c8d6d6',
              }}>{cat}</button>
            ))}
          </div>
        </div>

        <p style={{ color: '#8aaab8', fontSize: '13px', marginBottom: '24px', letterSpacing: '1px' }}>
          {filtrados.length} producto{filtrados.length !== 1 ? 's' : ''} encontrado{filtrados.length !== 1 ? 's' : ''}
        </p>

        {filtrados.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: '#6b7a7a' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px' }}>No se encontraron productos</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '28px',
          }}>
            {filtrados.map(product => (
              <div key={product.id} style={{
                background: 'white', borderRadius: '4px', overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'
                }}
              >
                <img src={product.image?.startsWith('http') ? product.image : product.image ? `http://localhost:3000/uploads/products/${product.image}` : 'https://via.placeholder.com/220'}
                  style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                <div style={{ padding: '18px' }}>
                  <span style={{
                    fontSize: '10px', fontWeight: '700', color: '#8aaab8',
                    textTransform: 'uppercase', letterSpacing: '2px'
                  }}>{product.category}</span>
                  <h3 style={{
                    margin: '8px 0 6px', fontSize: '18px', fontWeight: '400',
                    fontFamily: 'Cormorant Garamond, serif'
                  }}>{product.name}</h3>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: '#3d4f4f', marginBottom: '16px' }}>
                    ${product.price}
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => navigate(`/products/${product.id}`)} style={{
                      flex: 1, padding: '10px', background: '#1a1e1e', color: 'white',
                      border: 'none', borderRadius: '2px', cursor: 'pointer',
                      fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase'
                    }}>Ver detalle</button>
                    <button onClick={() => addItemToCart(product)} style={{
                      flex: 1, padding: '10px', background: '#8aaab8', color: '#1a1e1e',
                      border: 'none', borderRadius: '2px', cursor: 'pointer',
                      fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: '700'
                    }}>+ Carrito</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Products