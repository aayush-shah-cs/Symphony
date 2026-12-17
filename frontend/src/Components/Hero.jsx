import React from 'react'
import { usePlayer } from '../context/PlayerContext'

const Hero = () => {
  const { tracks, playTrackAt, currentIndex } = usePlayer()

  return (
    <div className='h-[200px] w-full bg-[#2b2b2b] rounded-3xl p-3 overflow-y-auto'>
      {tracks.length === 0 && (
        <div className='text-gray-400 text-sm flex h-full items-center justify-center'>No tracks yet</div>
      )}
      <ul className='flex flex-col gap-1'>
        {tracks.map((track, index) => (
          <li
            key={track._id}
            onClick={() => playTrackAt(index)}
            className={`flex justify-between items-center px-3 py-2 rounded-xl cursor-pointer text-sm ${
              index === currentIndex ? 'bg-gray-600 text-white' : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span>{track.title}</span>
            <span className='text-xs text-gray-400'>{track.artist?.username}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Hero
