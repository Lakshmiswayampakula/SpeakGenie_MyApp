import type { AudioStory } from '../types'
import { useNavigate } from 'react-router-dom'

interface StoryCarouselProps {
  title: string
  stories: AudioStory[]
  showAllLink?: string
}

export default function StoryCarousel({
  title,
  stories,
  showAllLink,
}: StoryCarouselProps) {
  const navigate = useNavigate()

  return (
    <div className="w-full mb-6">
      <div className="flex items-center justify-between px-4 mb-3 sm:px-6 md:px-6 lg:px-8">
        <div className="flex items-center gap-1">
          <span className="text-lg sm:text-xl md:text-xl font-semibold text-gray-800">{title}</span>
          <span className="text-sm">✨</span>
        </div>
        {showAllLink && (
          <button 
            onClick={() => navigate(showAllLink)}
            className="text-green-500 text-sm font-medium hover:text-green-600 transition-colors"
          >
            Show all →
          </button>
        )}
      </div>
      <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide sm:px-6 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 md:gap-6 md:overflow-x-visible lg:px-8">
        {stories.map((story) => (
          <button
            key={story.id}
            onClick={() => navigate(`/now-playing?story=${story.id}`)}
            className="flex-shrink-0 w-32 sm:w-40 md:w-full hover:scale-105 transition-transform cursor-pointer"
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
                    target.parentElement.innerHTML = '<span class="text-4xl sm:text-5xl md:text-5xl">📖</span>'
                  }
                }}
              />
            </div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-700 font-medium text-left line-clamp-2">
              {story.title}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}

