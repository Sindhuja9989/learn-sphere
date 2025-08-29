import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register(){
  const nav = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'member' })
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await api('/auth/register', { method:'POST', body: form })
      login(res.token, res.user)
      nav('/communities')
    } catch (e) { setErr(e.message) }
  }

  return (
    <div className='container'>
      <div className='card'>
        <h2>Register</h2>
        <form onSubmit={submit} className='grid'>
          <input className='input' placeholder='Name' value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className='input' placeholder='Email' value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input className='input' placeholder='Password' type='password' value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          <select className='input' value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option value='member'>Member</option>
            <option value='moderator'>Moderator</option>
            <option value='admin'>Admin</option>
          </select>
          {err && <div className='small' style={{color:'#ff9aa2'}}>{err}</div>}
          <button className='btn primary'>Create account</button>
          <div className='small'>Have an account? <Link to='/login'>Login</Link></div>
        </form>
      </div>
    </div>
  )
}
