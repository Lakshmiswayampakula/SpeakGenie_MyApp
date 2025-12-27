import { Link, useLocation } from 'react-router-dom'

interface NavItem {
  path: string
  hashPath: string
  icon: string
  label: string
}

const navItems: NavItem[] = [
  { path: '/home', hashPath: '/#home', icon: '🏠', label: 'Home' },
  { path: '/learn', hashPath: '/#learn', icon: '🏆', label: 'Learn' },
  { path: '/call', hashPath: '/#call', icon: '📞', label: 'Call' },
  { path: '/profile', hashPath: '/#profile', icon: '👤', label: 'Profile' },
]

export default function BottomNav() {
  const location = useLocation()
  const currentPath = location.pathname || location.hash.replace('#', '') || '/'

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50 safe-area-inset-bottom">
      <div className="flex justify-around items-center max-w-md mx-auto md:max-w-7xl">
        {navItems.map((item) => {
          const isActive = currentPath === item.path || 
            (item.path === '/home' && (currentPath === '/' || currentPath === ''))
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 py-2 px-4 transition-colors ${
                isActive ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

