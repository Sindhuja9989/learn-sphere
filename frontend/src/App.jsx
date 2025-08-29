import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import CommunityList from './pages/CommunityList.jsx'
import CommunityDetail from './pages/CommunityDetail.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App(){
  const [activeCommunity, setActiveCommunity] = useState(null)
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/communities' element={
          <ProtectedRoute>
            <div className='container grid grid-2'>
              <CommunityList onSelect={setActiveCommunity} />
              <CommunityDetail community={activeCommunity} />
            </div>
          </ProtectedRoute>
        } />
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      </Routes>
    </AuthProvider>
  )
}
