const BASE_URL = 'http://localhost:3000/api'

export const loginUser = async (email, password) => {
  const response = await fetch(`${BASE_URL}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return response.json()
}

export const getUsers = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/users`, {
    headers: { 'Authorization': `Bearer ${token}` }
  })
  return response.json()
}

export const createUser = async (user) => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  })
  return response.json()
}

export const updateUser = async (id, user) => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  })
  return response.json()
}

export const deleteUser = async (id) => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/users/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  })
  return response.json()
}