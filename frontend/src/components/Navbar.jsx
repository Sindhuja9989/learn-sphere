import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <div className='nav'>
      <Link to='/'><strong>LearnSphere</strong></Link>
      <div style={{flex:1}} />
      {user ? (
        <>
          <span className='small'>Hi, {user.name} ({user.role})</span>
          <Link to='/communities'>Communities</Link>
          <Link to='/dashboard'>Analytics</Link>
          <button className='btn' onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to='/login'>Login</Link>
          <Link to='/register'>Register</Link>
        </>
      )}
    </div>
  )
}
