import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [role,setRole]=useState('user')
  const nav = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    try{
      const res = await axios.post(import.meta.env.VITE_API_BASE_URL + '/api/auth/register', { name, email, password, role })
      localStorage.setItem('token', res.data.token)
      if (role === 'chef') nav('/chef')
      else nav('/user')
    }catch(err){ alert(err.response?.data?.message || 'Register failed') }
  }
  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full p-2 border mb-2" />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border mb-2" />
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border mb-2" type="password" />
      <select value={role} onChange={e=>setRole(e.target.value)} className="w-full p-2 border mb-2">
        <option value="user">User</option>
        <option value="chef">Chef</option>
      </select>
      <button className="bg-blue-900 text-white px-4 py-2 rounded">Register</button>
    </form>
  )
}
