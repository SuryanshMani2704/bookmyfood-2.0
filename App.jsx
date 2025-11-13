import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ChefDashboard from './pages/ChefDashboard'
import UserDashboard from './pages/UserDashboard'

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="p-4 bg-blue-900 text-white flex justify-between">
        <Link to="/" className="font-bold">BookMyFood</Link>
        <div className="space-x-4">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/chef" element={<ChefDashboard/>} />
          <Route path="/user" element={<UserDashboard/>} />
        </Routes>
      </main>
    </div>
  )
}
