import React from 'react'
import { usePlayer } from '../context/PlayerContext'

const PlayView = () => {
  const { currentTrack, isPlaying, togglePlay, playNext, playPrev } = usePlayer()

  return (
    <div className='flex flex-col h-full w-full justify-between items-center p-1 gap-1'>
      <div className='h-[180px] w-[320px] bg-green-500 rounded-2xl overflow-hidden'>
        <img className='h-full w-full object-cover' src="https://i.pinimg.com/736x/12/76/f1/1276f16082e43a7a29abb9497e62c741.jpg" alt="cover" />
      </div>
      <div className='h-[20px] flex w-full justify-center text-amber-50 items-center p-1'>
        {currentTrack ? currentTrack.title : 'No track selected'}
      </div>
      <div className='h-[20px] flex w-full justify-center text-amber-50 items-center p-1'>
        {currentTrack?.artist?.username || 'Unknown Artist'}
      </div>
      <div className='flex gap-5'>
        <button onClick={playPrev} className='h-[40px] w-[40px] bg-gray-600 rounded-full flex justify-center items-center text-amber-50 p-1'>
          <i className="ri-skip-back-line"></i>
        </button>
        <button onClick={togglePlay} className='h-[45px] w-[45px] text-2xl bg-gray-600 rounded-full flex justify-center items-center text-amber-50 p-1'>
          <i className={isPlaying ? "ri-pause-large-fill" : "ri-play-large-fill"}></i>
        </button>
        <button onClick={playNext} className='h-[40px] w-[40px] bg-gray-600 rounded-full flex justify-center items-center text-amber-50 p-1'>
          <i className="ri-skip-forward-line"></i>
        </button>
      </div>
    </div>
  )
}

export default PlayView
