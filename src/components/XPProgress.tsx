interface XPProgressProps {
  level: number
  currentXP: number
  totalXP: number
  totalEarnedXP: number
}

export default function XPProgress({
  level,
  currentXP,
  totalXP,
  totalEarnedXP,
}: XPProgressProps) {
  const progressPercentage = (currentXP / totalXP) * 100

  return (
    <div className="bg-green-500 w-full p-4 mb-4 relative">
      <div className="flex items-center justify-between mb-2 px-4 md:px-6 lg:px-8">
        <span className="text-white text-xs md:text-sm font-semibold">XP PROGRESS</span>
        <button className="text-white hover:opacity-80 transition-opacity">
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
            />
          </svg>
        </button>
      </div>
      <div className="flex items-center gap-2 mb-2 px-4 md:px-6 lg:px-8">
        <span className="text-white font-bold text-lg md:text-xl">L{level}</span>
        <div className="flex-1 bg-green-600 rounded-full h-3 md:h-4 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <span className="text-white text-sm md:text-base font-semibold">
          Next: L{level + 1}
        </span>
      </div>
      <div className="flex items-center gap-1 px-4 md:px-6 lg:px-8">
        <span className="text-white text-xs md:text-sm">✨</span>
        <span className="text-white text-sm md:text-base font-semibold">{totalEarnedXP} XP</span>
      </div>
    </div>
  )
}

