import { useState } from 'react'
import { useOrder } from '../context/OrderContext'

function Cart() {
  const { order, count, total, addItemToCart, clearCart, createOrder } = useOrder()
  const [abierto, setAbierto] = useState(false)

  const handleCreateOrder = async () => {
    const user = localStorage.getItem('user')
    if (!user) {
      alert('Debés iniciar sesión para realizar un pedido')
      return
    }
    await createOrder()
    alert('✅ Orden creada correctamente')
  }

  return (
    <>
      {/* Botón del carrito */}
      <button onClick={() => setAbierto(true)} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: '#8aaab8', fontSize: '13px', letterSpacing: '2px',
        textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px'
      }}>
        🛒
        {count > 0 && (
          <span style={{
            background: '#8aaab8', color: '#1a1e1e', borderRadius: '50%',
            width: '20px', height: '20px', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', fontWeight: '700'
          }}>{count}</span>
        )}
      </button>

      {/* Sidebar del carrito */}
      {abierto && (
        <div style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width: '380px', background: 'white',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
          zIndex: 1000, display: 'flex', flexDirection: 'column'
        }}>
          {/* Header */}
          <div style={{
            padding: '24px', borderBottom: '1px solid #eee',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <h2 style={{ margin: 0, fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: '400' }}>
              Tu carrito ({count})
            </h2>
            <button onClick={() => setAbierto(false)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '24px', color: '#666'
            }}>×</button>
          </div>

          {/* Productos */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
            {order.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', marginTop: '48px' }}>Tu carrito está vacío</p>
            ) : (
              order.map(item => (
                <div key={item._id} style={{
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '16px 0', borderBottom: '1px solid #f0f0f0'
                }}>
                  <img src={item.image ? `http://localhost:3000/uploads/products/${item.image}` : 'https://via.placeholder.com/60'}
                    alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '2px' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: '0 0 4px', fontWeight: '600', fontSize: '14px' }}>{item.name}</p>
                    <p style={{ margin: 0, color: '#666', fontSize: '13px' }}>${item.price} x {item.quantity}</p>
                  </div>
                  <button onClick={() => addItemToCart(item)} style={{
                    background: '#1a1e1e', color: 'white', border: 'none',
                    borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontSize: '16px'
                  }}>+</button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {order.length > 0 && (
            <div style={{ padding: '24px', borderTop: '1px solid #eee' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span style={{ fontWeight: '600' }}>Total</span>
                <span style={{ fontWeight: '700', fontSize: '18px' }}>${total.toFixed(2)}</span>
              </div>
              <button onClick={handleCreateOrder} style={{
                width: '100%', padding: '14px', background: '#1a1e1e',
                color: 'white', border: 'none', borderRadius: '2px',
                cursor: 'pointer', fontSize: '12px', fontWeight: '700',
                letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px'
              }}>Realizar pedido</button>
              <button onClick={clearCart} style={{
                width: '100%', padding: '14px', background: 'none',
                color: '#666', border: '1px solid #ddd', borderRadius: '2px',
                cursor: 'pointer', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase'
              }}>Vaciar carrito</button>
            </div>
          )}
        </div>
      )}

      {/* Overlay */}
      {abierto && (
        <div onClick={() => setAbierto(false)} style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.3)', zIndex: 999
        }} />
      )}
    </>
  )
}

export default Cart