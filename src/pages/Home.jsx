import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProducts } from '../services/productService'
import { useOrder } from '../context/OrderContext'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { addItemToCart } = useOrder()

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data)
      setLoading(false)
    })
  }, [])

  if (loading) return (
    <div style={{ textAlign: 'center', marginTop: '80px', fontSize: '18px', color: '#6b7a7a' }}>
      Cargando colección...
    </div>
  )

  return (
    <div>
      {/* Hero - Lookbook */}
      <div style={{ position: 'relative' }}>

        {/* Título encima */}
        <div style={{
          background: '#1a1e1e', textAlign: 'center', padding: '40px 24px 32px',
        }}>
          <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '12px' }}>
            Nueva Colección
          </p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '52px', fontWeight: '300', color: 'white', marginBottom: '8px' }}>
            Rosée
          </h1>
          <p style={{ fontSize: '14px', color: '#b0bec5', marginBottom: '0', fontWeight: '300', letterSpacing: '2px' }}>
            ELEGANCIA QUE SE SIENTE
          </p>
        </div>

        {/* 3 imágenes en fila */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', background: '#1a1e1e', padding: '4px' }}>
          {[
            'https://i.pinimg.com/736x/b1/7d/9c/b17d9c1a3f99dd16ca1adc9e0f808ff1.jpg',
            'https://img.ltwebstatic.com/images3_spmp/2024/01/20/f0/17056823899b90bec42dc55d7a1afcaa7b629cec58_thumbnail_405x552.jpg',
            'https://t4.ftcdn.net/jpg/01/70/01/65/360_F_170016530_HDpXfFSHCUb4XSZQuxgjEA2JfBXIm0Pu.jpg'
          ].map((img, i) => (
            <div key={i} style={{ overflow: 'hidden', position: 'relative' }}
              onMouseEnter={e => e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.querySelector('img').style.transform = 'scale(1)'}
            >
              <img src={img} alt={`lookbook-${i}`} style={{
                width: '100%', height: '500px', objectFit: 'cover',
                display: 'block', transition: 'transform 0.6s ease'
              }} />
            </div>
          ))}
        </div>

        {/* Botón abajo */}
        <div style={{ background: '#1a1e1e', textAlign: 'center', padding: '32px 24px 40px' }}>
          <button
            onClick={() => navigate('/products')}
            style={{
              background: 'transparent', color: '#8aaab8',
              border: '1px solid #8aaab8',
              padding: '14px 40px', borderRadius: '2px',
              fontSize: '12px', fontWeight: '700', cursor: 'pointer',
              letterSpacing: '3px', textTransform: 'uppercase'
            }}>
            Ver colección
          </button>
        </div>
      </div>

      {/* Productos */}
      <div style={{ padding: '64px 32px', background: '#f4f6f7' }}>
        <p style={{ textAlign: 'center', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '8px' }}>
          Destacados
        </p>
        <h2 style={{ textAlign: 'center', fontSize: '36px', fontWeight: '400', marginBottom: '48px', fontFamily: 'Cormorant Garamond, serif' }}>
          Nuestra Selección
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '28px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {products.map(product => (
            <div key={product._id} style={{
              background: 'white',
              borderRadius: '4px',
              overflow: 'hidden',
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
              <img
                src={product.image?.startsWith('http') ? product.image : product.image ? `http://localhost:3000/uploads/products/${product.image}` : 'https://via.placeholder.com/220'}
                alt={product.name}
                style={{ width: '100%', height: '220px', objectFit: 'cover' }}
              />
              <div style={{ padding: '18px' }}>
                <span style={{
                  fontSize: '10px', fontWeight: '700', color: '#8aaab8',
                  textTransform: 'uppercase', letterSpacing: '2px'
                }}>{product.category}</span>
                <h3 style={{
                  margin: '8px 0 6px', fontSize: '18px', fontWeight: '400',
                  fontFamily: 'Cormorant Garamond, serif'
                }}>
                  {product.name}
                </h3>
                <p style={{ fontSize: '18px', fontWeight: '700', color: '#3d4f4f', marginBottom: '16px' }}>
                  ${product.price}
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => navigate(`/products/${product._id}`)}
                    style={{
                      flex: 1, padding: '10px', background: '#1a1e1e', color: 'white',
                      border: 'none', borderRadius: '2px', cursor: 'pointer',
                      fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase'
                    }}>
                    Ver detalle
                  </button>
                  <button style={{
                    flex: 1, padding: '10px', background: '#8aaab8', color: '#1a1e1e',
                    border: 'none', borderRadius: '2px', cursor: 'pointer',
                    fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase',
                    fontWeight: '700'
                  }}>
                    + Carrito
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home