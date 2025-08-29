import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login(){
  const nav = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email:'', password:'' })
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await api('/auth/login', { method:'POST', body: form })
      login(res.token, res.user)
      nav('/communities')
    } catch (e) { setErr(e.message) }
  }

  return (
    <div className='container'>
      <div className='card'>
        <h2>Login</h2>
        <form onSubmit={submit} className='grid'>
          <input className='input' placeholder='Email' value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input className='input' placeholder='Password' type='password' value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          {err && <div className='small' style={{color:'#ff9aa2'}}>{err}</div>}
          <button className='btn primary'>Login</button>
          <div className='small'>No account? <Link to='/register'>Register</Link></div>
        </form>
      </div>
    </div>
  )
}
