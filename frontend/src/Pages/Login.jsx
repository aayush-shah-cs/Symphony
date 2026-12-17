import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../utils/api'

const Login = () => {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const isEmail = identifier.includes('@')
      await api.post('/auth/login', {
        [isEmail ? 'email' : 'username']: identifier,
        password
      })
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className='w-full h-screen flex items-center justify-center bg-gray-500'>
      <form onSubmit={handleSubmit} className='bg-[#2b2b2b] p-8 rounded-3xl flex flex-col gap-4 w-[320px]'>
        <h1 className='text-white text-xl font-semibold text-center'>Login</h1>
        {error && <p className='text-red-400 text-sm'>{error}</p>}
        <input
          className='h-[40px] rounded-full px-4 bg-gray-600 text-white'
          placeholder='Username or Email'
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
        />
        <input
          className='h-[40px] rounded-full px-4 bg-gray-600 text-white'
          placeholder='Password'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className='h-[40px] rounded-full bg-gray-300 text-black font-medium' type='submit'>
          Login
        </button>
        <p className='text-gray-400 text-sm text-center'>
          No account? <Link className='text-white underline' to='/register'>Register</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
