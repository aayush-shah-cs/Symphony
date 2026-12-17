import React, { useRef } from 'react'
import { usePlayer } from '../context/PlayerContext'

const Volume = () => {
  const { volume, setVolume, muted, setMuted } = usePlayer()
  const sliderRef = useRef(null)
  const isDragging = useRef(false)

  const updateVolumeFromEvent = (e) => {
    const rect = sliderRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    let percent = ((clientX - rect.left) / rect.width) * 100
    percent = Math.max(0, Math.min(100, percent))
    setVolume(percent)
  }

  const handleMouseDown = (e) => {
    isDragging.current = true
    updateVolumeFromEvent(e)
  }
  const handleMouseMove = (e) => {
    if (isDragging.current) updateVolumeFromEvent(e)
  }
  const handleMouseUp = () => {
    isDragging.current = false
  }

  return (
    <div
      className='bg-[#2b2b2b] w-full max-w-sm rounded-3xl p-5 flex flex-col gap-3 select-none'
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      <div className='flex items-center justify-between'>
        <div className='flex flex-col gap-1.5'>
          <div className='h-1 w-7 bg-gray-400 rounded-full'></div>
          <div className='h-1 w-5 bg-gray-400 rounded-full'></div>
          <div className='h-1 w-6 bg-gray-400 rounded-full'></div>
        </div>

        <button
          onClick={() => setMuted(!muted)}
          className={`relative h-7 w-12 rounded-full transition-colors duration-300 ${
            !muted ? 'bg-gray-300' : 'bg-gray-600'
          }`}
        >
          <div
            className={`absolute top-1 h-5 w-5 rounded-full bg-black transition-all duration-300 ${
              !muted ? 'left-6' : 'left-1'
            }`}
          ></div>
        </button>
      </div>

      <div
        ref={sliderRef}
        className='relative h-9 w-full rounded-full bg-[#1a1a1a] cursor-pointer overflow-hidden'
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div
          className='h-full bg-gray-300 rounded-full transition-all duration-75'
          style={{ width: `${muted ? 0 : volume}%` }}
        ></div>
      </div>
    </div>
  )
}

export default Volume
