import React, { useEffect, useState } from 'react'
import { api } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'
import Analytics from '../components/Analytics.jsx'

export default function Dashboard(){
  const { token } = useAuth()
  const [communities, setCommunities] = useState([])
  const [active, setActive] = useState(null)

  useEffect(() => {
    api('/communities', { token }).then(c => {
      setCommunities(c)
      setActive(c[0] || null)
    }).catch(console.error)
  }, [token])

  return (
    <div className='container grid grid-2'>
      <div className='card'>
        <h3>Your Communities</h3>
        <div className='list'>
          {communities.map(c => (
            <button key={c._id} className='btn' onClick={() => setActive(c)}>{c.name}</button>
          ))}
        </div>
      </div>
      <Analytics community={active} />
    </div>
  )
}
