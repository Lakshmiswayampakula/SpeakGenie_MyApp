import { useNavigate } from 'react-router-dom'

interface ActionIcon {
  id: string
  icon: string
  label: string
  bgColor: string
  route: string
}

const actions: ActionIcon[] = [
  { id: 'video', icon: '📹', label: 'Video Learning', bgColor: 'bg-blue-100', route: '/learn' },
  { id: 'peer', icon: '📞', label: 'Peer Calls', bgColor: 'bg-blue-100', route: '/call' },
  { id: 'stories', icon: '📚', label: 'Stories', bgColor: 'bg-red-100', route: '/stories' },
  { id: 'ai', icon: '🕷️', label: 'AI Calls', bgColor: 'bg-red-100', route: '/call' },
]

export default function ActionIcons() {
  const navigate = useNavigate()

  return (
    <div className="w-full flex justify-around px-4 mb-6 sm:px-6 md:px-6 lg:px-8">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => navigate(action.route)}
          className="flex flex-col items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
        >
          <div className={`w-16 h-16 sm:w-20 sm:h-20 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full ${action.bgColor} flex items-center justify-center text-2xl sm:text-3xl md:text-3xl lg:text-4xl hover:shadow-lg transition-shadow relative`}>
            {action.icon}
            {action.id === 'peer' && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-[10px]">🔒</span>
              </div>
            )}
            {action.id === 'stories' && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-[10px]">🎧</span>
              </div>
            )}
          </div>
          <span className="text-xs sm:text-sm md:text-sm text-gray-700 font-medium text-center">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  )
}

