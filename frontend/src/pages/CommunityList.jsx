import React, { useEffect, useState } from 'react'
import { api } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function CommunityList({ onSelect }){
  const { token } = useAuth()
  const [communities, setCommunities] = useState([])
  const [form, setForm] = useState({ name:'', description:'' })

  const load = () => api('/communities', { token }).then(setCommunities).catch(console.error)
  useEffect(load, [token])

  const create = async () => {
    if (!form.name.trim()) return
    await api('/communities', { method:'POST', token, body: form })
    setForm({ name:'', description:'' })
    load()
  }

  return (
    <div className='card'>
      <h3>Your Topic Communities</h3>
      <div className='list'>
        {communities.map(c => (
          <button className='btn' key={c._id} onClick={() => onSelect(c)}>{c.name}</button>
        ))}
      </div>
      <div className='grid' style={{marginTop:'1rem'}}>
        <input className='input' placeholder='Community name' value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className='input' placeholder='Description' value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <button className='btn primary' onClick={create}>Create Community</button>
      </div>
    </div>
  )
}
