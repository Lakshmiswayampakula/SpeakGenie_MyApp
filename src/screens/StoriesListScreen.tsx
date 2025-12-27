import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import type { AudioStory } from '../types'

const allStories: AudioStory[] = [
  {
    id: '1',
    title: 'Christmas in Iceland',
    coverImage: '',
  },
  {
    id: '2',
    title: 'Birdy\'s Treasure Hunt',
    coverImage: '',
  },
  {
    id: '3',
    title: 'The Man Who Would Be King of Apes',
    coverImage: '',
  },
  {
    id: '4',
    title: 'The Firebird and the Grey Wolf',
    coverImage: '',
  },
  {
    id: '5',
    title: 'Halloween at the Café',
    coverImage: '',
  },
  {
    id: '6',
    title: 'Two Fables from India',
    coverImage: '',
  },
]

export default function StoriesListScreen() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center gap-2 text-gray-700 mb-4 hover:text-green-500 transition-colors"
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Audio Stories</h1>
            <span className="text-lg">✨</span>
          </div>
          <p className="text-gray-600 mt-2">Explore all our audio stories</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
          {allStories.map((story) => (
            <button
              key={story.id}
              onClick={() => navigate(`/now-playing?story=${story.id}`)}
              className="text-left hover:scale-105 transition-transform cursor-pointer"
            >
              <div className="bg-gray-200 rounded-lg overflow-hidden mb-2 hover:shadow-lg transition-shadow">
                <img
                  src={`/images/story_${story.id}.png`}
                  alt={story.title}
                  className="w-full h-auto object-contain block"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    if (target.parentElement) {
                      target.parentElement.className = 'bg-gray-200 rounded-lg overflow-hidden mb-2 hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center min-h-[200px] aspect-[3/4]'
                      target.parentElement.innerHTML = '<span class="text-4xl md:text-5xl">📖</span>'
                    }
                  }}
                />
              </div>
              <p className="text-xs md:text-sm text-gray-700 font-medium line-clamp-2">
                {story.title}
              </p>
            </button>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

