import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function UserDashboard(){
  const [orders,setOrders]=useState([])
  useEffect(()=>{
    (async ()=>{
      try{
        const token = localStorage.getItem('token')
        const res = await axios.get(import.meta.env.VITE_API_BASE_URL + '/api/orders/my', { headers: { Authorization: `Bearer ${token}` } })
        setOrders(res.data.orders || [])
      }catch(e){ console.error(e) }
    })()
  },[])
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      <div className="space-y-4">
        {orders.map(o => (
          <div key={o._id} className="p-4 border bg-white">
            <div className="flex justify-between">
              <div><strong>Total:</strong> ₹{o.total}</div>
              <div><strong>Status:</strong> {o.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
