import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function Home(){
  const [chefs, setChefs] = useState([])
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_BASE_URL + '/api/chefs')
      .then(res => setChefs(res.data.chefs || []))
      .catch(console.error)
  },[])
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Home — Featured Chefs</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {chefs.map(c => (
          <div key={c._id} className="p-4 border rounded bg-white">
            <h2 className="font-semibold">{c.user?.name || 'Chef'}</h2>
            <p className="text-sm">{c.bio}</p>
            <a className="text-blue-600" href={`#/chef/${c._id}/menu`}>View Menu</a>
          </div>
        ))}
      </div>
    </div>
  )
}
