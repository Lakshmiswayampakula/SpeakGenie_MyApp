import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const funFacts = [
  'Queue is the only word where the last four letters are silent.',
  'The word "set" has more definitions than any other word in English.',
  'The shortest complete sentence in English is "I am."',
  'The word "bookkeeper" is the only unhyphenated English word with three consecutive double letters.',
  'The word "alphabet" comes from the first two letters of the Greek alphabet: alpha and beta.',
]

export default function FindingPartnerScreen() {
  const navigate = useNavigate()
  const [timeElapsed, setTimeElapsed] = useState(0)
  const maxTime = 45
  const [randomFact] = useState(
    funFacts[Math.floor(Math.random() * funFacts.length)]
  )

  useEffect(() => {
    if (timeElapsed >= maxTime) {
      navigate('/live-practice')
      return
    }

    const timer = setInterval(() => {
      setTimeElapsed((prev) => {
        if (prev + 1 >= maxTime) {
          clearInterval(timer)
          navigate('/live-practice')
          return maxTime
        }
        return prev + 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeElapsed, maxTime, navigate])

  const progress = (timeElapsed / maxTime) * 100

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center pb-20 px-4">
      <div className="max-w-md w-full flex flex-col items-center">
        <div className="mb-6 flex items-center justify-center gap-2">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-full flex items-center justify-center border-2 border-blue-300">
            <span className="text-2xl md:text-3xl">👤</span>
          </div>
          <div className="relative">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-green-100 rounded-full flex items-center justify-center border-2 border-green-300">
              <svg
                className="w-8 h-8 md:w-10 md:h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <div className="w-16 h-16 md:w-20 md:h-20 bg-pink-100 rounded-full flex items-center justify-center border-2 border-pink-300">
            <span className="text-2xl md:text-3xl">👤</span>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center">
          Finding Partner
        </h1>

        <p className="text-sm md:text-base text-gray-600 text-center mb-6 px-4">
          Searching for a partner. Matching your level. Almost there...
        </p>

        <div className="w-full max-w-xs mb-6">
          <div className="flex justify-between text-xs md:text-sm text-gray-600 mb-2">
            <span>{timeElapsed}s</span>
            <span>/ {maxTime}s</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 md:h-3">
            <div
              className="bg-green-500 h-2 md:h-3 rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => navigate('/call')}
          className="text-green-600 hover:text-green-700 font-medium text-sm md:text-base mb-6 transition-colors"
        >
          Cancel
        </button>

        <div className="w-full max-w-xs bg-green-50 border border-green-200 rounded-lg p-4 md:p-5">
          <p className="text-xs md:text-sm font-semibold text-gray-800 mb-2">
            Did you know
          </p>
          <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
            {randomFact}
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

