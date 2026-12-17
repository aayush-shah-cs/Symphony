import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../utils/api'

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'user' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/auth/register', form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className='w-full h-screen flex items-center justify-center bg-gray-500'>
      <form onSubmit={handleSubmit} className='bg-[#2b2b2b] p-8 rounded-3xl flex flex-col gap-4 w-[320px]'>
        <h1 className='text-white text-xl font-semibold text-center'>Register</h1>
        {error && <p className='text-red-400 text-sm'>{error}</p>}
        <input className='h-[40px] rounded-full px-4 bg-gray-600 text-white' name='username' placeholder='Username' value={form.username} onChange={handleChange} />
        <input className='h-[40px] rounded-full px-4 bg-gray-600 text-white' name='email' placeholder='Email' value={form.email} onChange={handleChange} />
        <input className='h-[40px] rounded-full px-4 bg-gray-600 text-white' name='password' type='password' placeholder='Password' value={form.password} onChange={handleChange} />
        <select className='h-[40px] rounded-full px-4 bg-gray-600 text-white' name='role' value={form.role} onChange={handleChange}>
          <option value='user'>Listener</option>
          <option value='artist'>Artist</option>
        </select>
        <button className='h-[40px] rounded-full bg-gray-300 text-black font-medium' type='submit'>
          Create account
        </button>
        <p className='text-gray-400 text-sm text-center'>
          Already have an account? <Link className='text-white underline' to='/login'>Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Register
