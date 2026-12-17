import React from 'react'

const Navbar = () => {
  return (
    <div className='h-[50px] w-full bg-[#2b2b2b] rounded-3xl flex items-center justify-between p-3'>
      <div className='h-[40px] w-[40px] bg-gray-600 rounded-full overflow-hidden'>
        <img className='flex bg-center contain-content h-full w-full' src="https://i.pinimg.com/736x/79/da/d8/79dad8f5df62ed2b828b4ffc268eb5cf.jpg" alt="" />
      </div>
      <input className='h-[35px] w-[150px] text-amber-50 bg-gray-600 rounded-full pl-5' placeholder='Search'></input>
      <button className='h-[35px] w-[35px] text-amber-50 text-2xl bg-gray-600 rounded-full'>
        <i className="ri-settings-3-line"></i>
      </button>
    </div>
  )
}

export default Navbar
