import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

export default function LivePracticeScreen() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center pb-20 px-4">
      <div className="max-w-md w-full flex flex-col items-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
          Live Practice
        </h1>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-green-100 rounded-full animate-ping opacity-20"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-green-200 rounded-full animate-ping opacity-30"></div>
          </div>
          <div className="relative w-20 h-20 md:w-28 md:h-28 bg-green-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
            <svg
              className="w-10 h-10 md:w-14 md:h-14 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
            Practice Speaking
          </h2>
          <p className="text-sm md:text-base text-gray-600">
            Connect with students to practice English speaking
          </p>
        </div>

        <button
          onClick={() => navigate('/finding-partner')}
          className="w-full max-w-xs bg-green-500 text-white font-semibold py-3 md:py-4 px-6 rounded-lg hover:bg-green-600 transition-colors text-base md:text-lg shadow-lg"
        >
          Start Live Practice
        </button>

        <button
          onClick={() => navigate('/call')}
          className="mt-4 text-gray-600 hover:text-gray-800 transition-colors text-sm md:text-base"
        >
          ← Back to Calls
        </button>
      </div>

      <BottomNav />
    </div>
  )
}

