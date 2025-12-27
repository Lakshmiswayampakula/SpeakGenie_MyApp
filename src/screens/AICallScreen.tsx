import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

export default function AICallScreen() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const characterName = searchParams.get('character') || 'Doraemon'
  const characterId = searchParams.get('id') || '1'
  
  const [isCallActive, setIsCallActive] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [hasError, setHasError] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeakerOn, setIsSpeakerOn] = useState(true)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null
    
    if (isCallActive && !hasError) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isCallActive, hasError])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartCall = () => {
    setIsCallActive(true)
    setHasError(false)
    setCallDuration(0)
  }

  const handleEndCall = () => {
    setIsCallActive(false)
    setCallDuration(0)
    setHasError(false)
    navigate('/call')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-blue-50 flex flex-col items-center justify-center pb-20 px-4">
      <div className="max-w-md w-full flex flex-col items-center">
        <div className="mb-6 relative">
          <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center border-4 border-purple-200 shadow-xl overflow-hidden">
            <img
              src={`/images/ai${characterId}.jpg`}
              alt={characterName.replace('Talk with ', '')}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                if (target.parentElement) {
                  target.parentElement.innerHTML = '<span class="text-6xl md:text-8xl">🤖</span>'
                }
              }}
            />
          </div>
          {isCallActive && !hasError && (
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Live
            </div>
          )}
        </div>

        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 text-center">
          Call with {characterName.replace('Talk with ', '')}
        </h1>

        <div className="mb-6 text-center">
          {isCallActive ? (
            <>
              <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-1">
                {formatTime(callDuration)}
              </div>
              {hasError && (
                <div className="text-red-500 font-medium text-sm md:text-base">
                  Error
                </div>
              )}
            </>
          ) : (
            <div className="text-gray-600 text-sm md:text-base">
              Ready to start
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-4 md:gap-6 mb-6">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors ${
              isMuted
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-white hover:bg-gray-100 border-2 border-gray-300'
            } shadow-lg`}
            disabled={!isCallActive}
          >
            {isMuted ? (
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
            )}
          </button>

          <button
            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors ${
              isSpeakerOn
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-white hover:bg-gray-100 border-2 border-gray-300'
            } shadow-lg`}
            disabled={!isCallActive}
          >
            <svg
              className={`w-6 h-6 md:w-7 md:h-7 ${
                isSpeakerOn ? 'text-white' : 'text-gray-700'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
            </svg>
          </button>

          <button
            onClick={handleEndCall}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors shadow-lg"
          >
            <svg
              className="w-6 h-6 md:w-7 md:h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z"
              />
            </svg>
          </button>
        </div>

        {!isCallActive && (
          <button
            onClick={handleStartCall}
            className="w-full max-w-xs bg-green-500 text-white font-semibold py-3 md:py-4 px-6 rounded-lg hover:bg-green-600 transition-colors text-base md:text-lg shadow-lg mb-4"
          >
            Start Call
          </button>
        )}

        <button
          onClick={() => navigate('/call')}
          className="text-gray-600 hover:text-gray-800 transition-colors text-sm md:text-base"
        >
          ← Back to Calls
        </button>
      </div>

      <BottomNav />
    </div>
  )
}

