import { useState, useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

interface StoryData {
  id: string
  title: string
  subtitle: string
  description: string
  audioUrl: string
}

// Audio URLs - IMPORTANT: Replace these with actual audio files
// Option 1: Download audio from Storynory (https://www.storynory.com/) after obtaining proper licensing
// Option 2: Use your own audio files hosted in the public folder (e.g., '/audio/story1.mp3')
// Option 3: Use other free/public domain audio story sources
// 
// To use Storynory audio:
// 1. Visit https://www.storynory.com/licencing/ for licensing information
// 2. Download the MP3 files from their website
// 3. Place them in your public/audio folder
// 4. Update the URLs below to point to your local files (e.g., '/audio/story1.mp3')
const storyDataMap: Record<string, StoryData> = {
  '1': {
    id: '1',
    title: 'Christmas in Iceland',
    subtitle: 'The 13 Christmas Imps',
    description: 'How a boy called Jason spent Christmas in a very special land where Santa doesn\'t visit – but where they do have 13 Christmas imps who bring presents.',
    audioUrl: '/audio/story1.mp3',
  },
  '2': {
    id: '2',
    title: 'Birdy\'s Treasure Hunt',
    subtitle: 'A Welsh Adventure',
    description: 'Jake and his family visit a Welsh farm for their holiday. A man with a metal detector is looking for buried treasure on the farm. But Jake\'s best friend Birdy and a pig called the Emperor have even better noses for treasure!',
    audioUrl: '/audio/story2.mp3',
  },
  '3': {
    id: '3',
    title: 'The Man Who Would Be King of the Apes',
    subtitle: 'A Chinese Fairy Tale',
    description: 'Two fairy tales from Southern China. In the first, a man is lost in the jungle, and is crowned King of the Apes. The second is a little like a romantic fairy tale that is well known in the west.',
    audioUrl: '/audio/story3.mp3',
  },
  '4': {
    id: '4',
    title: 'The Firebird and the Grey Wolf',
    subtitle: 'A Russian Fairy Tale',
    description: 'The classic Russian fairy story of a Prince who goes in search of the mystical and wonderful firebird or yar-bird.',
    audioUrl: '/audio/story4.mp3',
  },
  '5': {
    id: '5',
    title: 'Halloween at the Café',
    subtitle: 'A Mouse Adventure',
    description: 'The mice who live in the café by the sea overhear that ghost pirates are coming to the café. Should they run away? Our reluctant hero Jimmy mouse is sent to investigate.',
    audioUrl: '/audio/story5.mp3',
  },
  '6': {
    id: '6',
    title: 'Two Fables from India',
    subtitle: 'Panchatantra Tales',
    description: 'Two fun fables from India\'s Panchatantra – The Lion the Cave and the Jackal. The Bedbug and the Flea.',
    audioUrl: '/audio/story6.mp3',
  },
}

export default function NowPlayingScreen() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const storyId = searchParams.get('story') || '4'
  const story = storyDataMap[storyId] || storyDataMap['4']
  
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [volume, setVolume] = useState(100)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize audio when story changes
  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current
      
      // Reset audio
      audio.load()
      setCurrentTime(0)
      setIsPlaying(false)
      setIsLoading(true)

      // Set up event listeners
      const handleLoadedMetadata = () => {
        setTotalTime(audio.duration)
        setIsLoading(false)
      }

      const handleTimeUpdate = () => {
        setCurrentTime(audio.currentTime)
      }

      const handleEnded = () => {
        setIsPlaying(false)
        setCurrentTime(0)
      }

      const handleError = () => {
        setIsLoading(false)
        console.error('Error loading audio')
      }

      audio.addEventListener('loadedmetadata', handleLoadedMetadata)
      audio.addEventListener('timeupdate', handleTimeUpdate)
      audio.addEventListener('ended', handleEnded)
      audio.addEventListener('error', handleError)

      return () => {
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
        audio.removeEventListener('timeupdate', handleTimeUpdate)
        audio.removeEventListener('ended', handleEnded)
        audio.removeEventListener('error', handleError)
      }
    }
  }, [storyId, story.audioUrl])

  // Update volume when it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progressPercentage = totalTime > 0 ? (currentTime / totalTime) * 100 : 0

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch((error) => {
          console.error('Error playing audio:', error)
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleSeek = (seconds: number) => {
    if (audioRef.current) {
      const newTime = Math.max(0, Math.min(totalTime, audioRef.current.currentTime + seconds))
      audioRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && totalTime > 0) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const percentage = x / rect.width
      const newTime = percentage * totalTime
      audioRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-green-50 px-4 py-3 flex items-center justify-between w-full">
          <button onClick={() => navigate('/home')} className="text-gray-700 hover:text-green-500 transition-colors">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <span className="text-sm font-semibold text-gray-800">NOW PLAYING</span>
          <div className="flex items-center gap-3">
            <button className="text-gray-700">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </button>
            <div className="relative">
              <button className="bg-green-500 text-white rounded p-1">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                7
              </span>
            </div>
          </div>
      </div>

      <div className="max-w-md mx-auto">
        <div className="px-4 py-6">
        <div className="mb-6">
          <div className="bg-gray-200 rounded-lg border-2 border-green-500 overflow-hidden">
            <img
              src={`/images/s${storyId}.png`}
              alt={story.title}
              className="w-full h-auto object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                if (target.parentElement) {
                  target.parentElement.className = 'bg-gradient-to-br from-orange-100 via-yellow-100 to-blue-100 rounded-lg border-2 border-green-500 aspect-[4/3] relative overflow-hidden flex items-center justify-center'
                  target.parentElement.innerHTML = `
                    <div class="text-center">
                      <div class="text-6xl mb-2">🏔️</div>
                      <div class="text-xl md:text-2xl font-bold text-gray-800">${story.subtitle}</div>
                    </div>
                  `
                }
              }}
            />
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">{story.title}</h1>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`text-2xl transition-transform hover:scale-110 ${isLiked ? 'text-red-500' : 'text-gray-400'}`}
            >
              {isLiked ? '❤️' : '🤍'}
            </button>
          </div>
          <p className="text-gray-600 mb-4 text-sm md:text-base">
            {story.description}
          </p>
          <button 
            onClick={() => navigate(`/story-quiz?story=${storyId}`)}
            className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600 transition-colors shadow-lg"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Test Your Understanding</span>
            <span className="text-sm opacity-90">7 Questions</span>
          </button>
        </div>

        <audio
          ref={audioRef}
          src={story.audioUrl}
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        <div className="mt-8">
          {isLoading && (
            <div className="text-center text-sm text-gray-500 mb-4">
              Loading audio...
            </div>
          )}
          
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalTime)}</span>
            </div>
            <div 
              className="w-full bg-gray-200 rounded-full h-2 cursor-pointer"
              onClick={handleProgressClick}
            >
              <div
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 md:gap-4">
            <button 
              onClick={() => setVolume(Math.max(0, volume - 10))}
              className="text-gray-600 text-xl hover:text-green-500 transition-colors"
              title="Volume Down"
            >
              {volume > 0 ? '🔊' : '🔇'}
            </button>
            <button 
              onClick={() => handleSeek(-10)}
              className="text-gray-600 text-xl hover:text-green-500 transition-colors"
              title="Rewind 10s"
            >
              ↶
            </button>
            <button 
              className="text-gray-600 text-xl hover:text-green-500 transition-colors"
              title="Previous"
            >
              ⏮
            </button>
            <button
              onClick={handlePlayPause}
              disabled={isLoading}
              className="bg-green-500 text-white rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-2xl md:text-3xl shadow-lg hover:bg-green-600 transition-all hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            <button 
              className="text-gray-600 text-xl hover:text-green-500 transition-colors"
              title="Next"
            >
              ⏭
            </button>
            <button 
              onClick={() => handleSeek(10)}
              className="text-gray-600 text-xl hover:text-green-500 transition-colors"
              title="Forward 10s"
            >
              ↷
            </button>
            <button 
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.currentTime = 0
                  setCurrentTime(0)
                }
              }}
              className="text-gray-600 text-xl hover:text-green-500 transition-colors"
              title="Restart"
            >
              🔁
            </button>
          </div>
          <div className="mt-2 text-center text-xs text-gray-500">
            {isLoading ? 'Loading...' : isPlaying ? 'Playing...' : 'Paused'}
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

