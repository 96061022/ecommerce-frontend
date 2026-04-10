const BASE_URL = 'http://localhost:3000/api'

export const getProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`)
  return response.json()
}

export const getProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`)
  return response.json()
}

export const createProduct = async (formData) => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: formData
  })
  return response.json()
}

export const updateProduct = async (id, formData) => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${token}` },
    body: formData
  })
  return response.json()
}

export const deleteProduct = async (id) => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  })
  return response.json()
}