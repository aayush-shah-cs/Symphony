import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import api from '../utils/api'

const PlayerContext = createContext(null)
export const usePlayer = () => useContext(PlayerContext)

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(new Audio())
  const [tracks, setTracks] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(65)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    api.get('/music')
      .then(res => setTracks(res.data.musics || []))
      .catch(err => console.error('failed to fetch musics', err))
  }, [])

  const currentTrack = tracks[currentIndex] || null

  useEffect(() => {
    if (!currentTrack) return
    audioRef.current.src = currentTrack.uri
    if (isPlaying) audioRef.current.play().catch(() => {})
  }, [currentTrack])

  useEffect(() => {
    audioRef.current.volume = muted ? 0 : volume / 100
  }, [volume, muted])

  useEffect(() => {
    const audio = audioRef.current
    const handleEnded = () => playNext()
    audio.addEventListener('ended', handleEnded)
    return () => audio.removeEventListener('ended', handleEnded)
  }, [currentIndex, tracks])

  const play = () => {
    if (!currentTrack) return
    audioRef.current.play().catch(() => {})
    setIsPlaying(true)
  }
  const pause = () => {
    audioRef.current.pause()
    setIsPlaying(false)
  }
  const togglePlay = () => (isPlaying ? pause() : play())

  const playNext = () => {
    if (tracks.length === 0) return
    setCurrentIndex(i => (i + 1) % tracks.length)
    setIsPlaying(true)
  }
  const playPrev = () => {
    if (tracks.length === 0) return
    setCurrentIndex(i => (i - 1 + tracks.length) % tracks.length)
    setIsPlaying(true)
  }
  const playTrackAt = (index) => {
    setCurrentIndex(index)
    setIsPlaying(true)
  }

  return (
    <PlayerContext.Provider value={{
      tracks, currentTrack, currentIndex, isPlaying,
      volume, setVolume, muted, setMuted,
      play, pause, togglePlay, playNext, playPrev, playTrackAt
    }}>
      {children}
    </PlayerContext.Provider>
  )
}
