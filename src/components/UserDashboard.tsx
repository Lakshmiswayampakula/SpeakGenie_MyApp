interface UserDashboardProps {
  greeting: string
  userName: string
  userAvatar: string
  gems: number
  isPro: boolean
  level: number
  currentXP: number
  totalXP: number
  totalEarnedXP: number
}

export default function UserDashboard({
  greeting,
  userName,
  userAvatar,
  gems,
  isPro,
  level,
  currentXP,
  totalXP,
  totalEarnedXP,
}: UserDashboardProps) {
  const progressPercentage = (currentXP / totalXP) * 100

  return (
    <div className="bg-green-500 w-full pt-4 pb-6 mb-6 rounded-b-2xl">
      <div className="px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img
              src={userAvatar}
              alt={userName}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white"
            />
            <div>
              <p className="text-sm md:text-base text-white">{greeting}</p>
              <h1 className="font-bold text-white text-lg md:text-xl">{userName}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white rounded-full px-3 py-1 md:px-4 md:py-2 border border-white/30">
              <span className="text-sm md:text-base font-bold">G</span>
              <span className="text-sm md:text-base font-semibold">{gems}</span>
            </div>
            {isPro && (
              <button className="bg-orange-500 text-white text-xs md:text-sm font-bold px-3 py-1 md:px-4 md:py-2 rounded-full">
                PRO
              </button>
            )}
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-lg p-4 relative border border-white/30 shadow-lg">
          <div className="flex items-center justify-between mb-2">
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
          <div className="flex items-center gap-2 mb-2">
            <span className="text-white font-bold text-lg md:text-xl">L{level}</span>
            <div className="flex-1 bg-white/30 backdrop-blur-sm rounded-full h-3 md:h-4 overflow-hidden border border-white/20">
              <div
                className="bg-white h-full rounded-full transition-all shadow-sm"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <span className="text-white text-sm md:text-base font-semibold">
              Next: L{level + 1}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-white text-xs md:text-sm">✨</span>
            <span className="text-white text-sm md:text-base font-semibold">{totalEarnedXP} XP</span>
          </div>
        </div>
      </div>
    </div>
  )
}

