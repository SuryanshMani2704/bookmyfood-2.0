import React, { useState } from 'react'
import axios from 'axios'

export default function ChefDashboard(){
  const [title,setTitle]=useState('')
  const [desc,setDesc]=useState('')
  const [price,setPrice]=useState('')

  const addMenu = async (e) =>{
    e.preventDefault();
    try{
      const token = localStorage.getItem('token')
      await axios.post(import.meta.env.VITE_API_BASE_URL + '/api/chefs/menu', { title, description: desc, price: Number(price), imageUrl: '' }, { headers: { Authorization: `Bearer ${token}` } })
      alert('Menu added')
    }catch(err){ alert(err.response?.data?.message || 'Failed') }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Chef Dashboard</h1>
      <form onSubmit={addMenu}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Dish Title" className="w-full p-2 border mb-2" />
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full p-2 border mb-2" />
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" className="w-full p-2 border mb-2" />
        <button className="bg-blue-900 text-white px-4 py-2 rounded">Add to Menu</button>
      </form>
    </div>
  )
}
