import { createContext, useContext, useState } from 'react'

const OrderContext = createContext()

export function OrderProvider({ children }) {
  const [order, setOrder] = useState([])
  const [count, setCount] = useState(0)
  const [total, setTotal] = useState(0)

  const addItemToCart = (product) => {
    const exists = order.find(item => item._id === product._id)
    let newOrder

    if (exists) {
      newOrder = order.map(item =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    } else {
      newOrder = [...order, { ...product, quantity: 1 }]
    }

    setOrder(newOrder)
    setCount(newOrder.reduce((acc, item) => acc + item.quantity, 0))
    setTotal(newOrder.reduce((acc, item) => acc + item.quantity * item.price, 0))
  }

  const clearCart = () => {
    setOrder([])
    setCount(0)
    setTotal(0)
  }

  const createOrder = async () => {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user'))

    const body = {
      user: user.id,
      totalPrice: total,
      products: order.map(item => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price
      }))
    }

    const response = await fetch('http://localhost:3000/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(body)
    })

    const data = await response.json()
    console.log('Orden creada:', data)

    // GET todas las órdenes y mostrarlas por consola
    const allOrders = await fetch('http://localhost:3000/api/orders', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    const ordersData = await allOrders.json()
    console.log('📦 Todas las órdenes:', ordersData)

    clearCart()
    return data
  }

  return (
    <OrderContext.Provider value={{ order, count, total, addItemToCart, clearCart, createOrder }}>
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  return useContext(OrderContext)
}