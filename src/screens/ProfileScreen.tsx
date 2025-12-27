import { useState, useEffect, useRef } from 'react'
import BottomNav from '../components/BottomNav'
import { getStoredXP, calculateXPData } from '../utils/xpSystem'

function getStoredProfilePhoto(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('userProfilePhoto')
}

function saveProfilePhoto(photoDataUrl: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('userProfilePhoto', photoDataUrl)
}

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'settings'>('overview')
  const [xpData, setXpData] = useState(() => {
    const totalXP = getStoredXP()
    return calculateXPData(totalXP)
  })
  const [showDropdown, setShowDropdown] = useState(false)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => getStoredProfilePhoto())
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateXP = () => {
      const totalXP = getStoredXP()
      setXpData(calculateXPData(totalXP))
    }
    
    updateXP()
    window.addEventListener('xpUpdated', updateXP)
    
    return () => {
      window.removeEventListener('xpUpdated', updateXP)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const dataUrl = reader.result as string
        setProfilePhoto(dataUrl)
        saveProfilePhoto(dataUrl)
      }
      reader.readAsDataURL(file)
    }
    // Reset input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    setShowDropdown(false)
  }

  const handleAddProfilePhoto = () => {
    fileInputRef.current?.click()
  }

  const achievements = [
    { id: '1', title: 'Journey Starter', level: 1, unlocked: xpData.level >= 1 },
    { id: '2', title: 'Brave Explorer', level: 3, unlocked: xpData.level >= 3 },
    { id: '3', title: 'Rising Star', level: 5, unlocked: xpData.level >= 5 },
    { id: '4', title: 'Grammar Guru', level: 10, unlocked: xpData.level >= 10 },
    { id: '5', title: 'Vocab Wizard', level: 15, unlocked: xpData.level >= 15 },
    { id: '6', title: 'Fluency Master', level: 20, unlocked: xpData.level >= 20 },
  ]

  const unlockedCount = achievements.filter(a => a.unlocked).length

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              src={profilePhoto || "https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshmi"}
              alt="Profile"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-gray-200"
            />
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Lakshmi</h1>
          </div>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <button
                  onClick={handleAddProfilePhoto}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700"
                >
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Add profile photo</span>
                </button>
                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700 border-t border-gray-200"
                  disabled
                >
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  <span className="opacity-50">Logout</span>
                </button>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === 'overview'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === 'achievements'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Achievements
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === 'settings'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Settings
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Learning Stats</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600">42</div>
                  <div className="text-sm text-gray-600">Stories Completed</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">18</div>
                  <div className="text-sm text-gray-600">Practice Calls</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">12</div>
                  <div className="text-sm text-gray-600">Quizzes Taken</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">📖</span>
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">Completed: The Melody of Friendship</div>
                    <div className="text-sm text-gray-600">2 hours ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">🏆</span>
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">Quiz: My Best Friend</div>
                    <div className="text-sm text-gray-600">5 hours ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">💬</span>
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">Practice Call: Favorite Animals</div>
                    <div className="text-sm text-gray-600">1 day ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">Achievements</h2>
              <div className="flex items-center gap-2 bg-green-500 text-white px-3 py-1.5 rounded-lg">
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
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                <span className="text-sm font-semibold">{unlockedCount}/6</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`rounded-lg p-3 md:p-4 text-center relative shadow-md ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {achievement.unlocked && (
                    <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-blue-300 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}

                  <div className="mb-2 flex justify-center">
                    {achievement.unlocked ? (
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-300 rounded-full flex items-center justify-center">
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
                            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                          />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-200 rounded-full flex items-center justify-center">
                        <svg
                          className="w-6 h-6 md:w-7 md:h-7 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  <h3 className={`font-semibold text-sm md:text-base mb-2 ${
                    achievement.unlocked ? 'text-white' : 'text-gray-700'
                  }`}>
                    {achievement.title}
                  </h3>

                  {!achievement.unlocked && (
                    <div className="inline-block bg-gray-200 text-gray-600 text-xs font-semibold px-2 py-1 rounded-full">
                      Level {achievement.level}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div>
                <div className="font-semibold text-gray-800">Notifications</div>
                <div className="text-sm text-gray-600">Manage your notification preferences</div>
              </div>
              <button className="bg-green-500 text-white px-4 py-2 rounded">Enable</button>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div>
                <div className="font-semibold text-gray-800">Language</div>
                <div className="text-sm text-gray-600">Select your preferred language</div>
              </div>
              <select className="border border-gray-300 rounded px-3 py-2">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-4">
              <div>
                <div className="font-semibold text-gray-800">Dark Mode</div>
                <div className="text-sm text-gray-600">Switch to dark theme</div>
              </div>
              <button className="bg-gray-300 text-gray-700 px-4 py-2 rounded">Off</button>
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  )
}

