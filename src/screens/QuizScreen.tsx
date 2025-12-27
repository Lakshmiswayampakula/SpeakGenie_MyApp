import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { DifficultyLevel } from '../types'
import BottomNav from '../components/BottomNav'

interface DifficultyOption {
  level: DifficultyLevel
  title: string
  description: string
  icon: string
  color: string
  borderColor: string
}

const difficultyOptions: DifficultyOption[] = [
  {
    level: 'easy',
    title: 'Easy',
    description: 'Short sentences & gentle vocabulary.',
    icon: '💡',
    color: 'text-green-500',
    borderColor: 'border-green-200',
  },
  {
    level: 'medium',
    title: 'Medium',
    description: 'Everyday situations with detail.',
    icon: '⭐',
    color: 'text-orange-500',
    borderColor: 'border-purple-200',
  },
  {
    level: 'hard',
    title: 'Hard',
    description: 'Longer thinking and tricky choices.',
    icon: '🎯',
    color: 'text-purple-500',
    borderColor: 'border-purple-200',
  },
]

export default function QuizScreen() {
  const navigate = useNavigate()
  const [step, setStep] = useState<'topic' | 'difficulty'>('topic')
  const [selectedTopic, setSelectedTopic] = useState<string>('')
  const [customTopic, setCustomTopic] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | null>(null)

  const predefinedTopics = [
    'My Best Friend',
    'Cricket Basics',
    'Solar System',
    'Healthy Habits',
    'Animals & Birds',
    'School Picnic',
  ]

  const canGenerate = selectedTopic && selectedDifficulty

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic)
    setCustomTopic('')
    setStep('difficulty')
  }

  const handleCustomTopicChange = (value: string) => {
    setCustomTopic(value)
    setSelectedTopic(value)
  }

  const handleGenerate = () => {
    if (canGenerate && selectedTopic && selectedDifficulty) {
      // Navigate to quiz questions page with topic and difficulty as query params
      navigate(`/quiz-questions?topic=${encodeURIComponent(selectedTopic)}&difficulty=${selectedDifficulty}`)
    }
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-md md:max-w-2xl lg:max-w-4xl mx-auto md:px-6 lg:px-8">
          <div className="px-4 py-4 border-b border-gray-200">
        <button
          onClick={() => navigate('/home')}
          className="flex items-center gap-2 text-gray-700 mb-4"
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
        <div className="text-xs text-gray-500 mb-2">LEARN TAB</div>
        <h1 className="text-2xl font-bold text-gray-800">Craft a custom quiz</h1>
        <p className="text-gray-600 text-sm mt-2">
          Pick a topic, choose difficulty, and we will build four fun questions instantly.
        </p>
        <div className="flex gap-2 mt-3">
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
            <span>🤖</span> AI Powered
          </span>
          <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
            4 Questions
          </span>
          <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
            Instant play
          </span>
        </div>
      </div>

      <div className="px-4 py-6">
        {step === 'topic' && (
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                STEP 1 Choose a topic:
              </h2>
              <input
                type="text"
                placeholder='e.g. "My school day" or "Planets in space" /60'
                value={customTopic}
                onChange={(e) => handleCustomTopicChange(e.target.value)}
                maxLength={60}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <div className="grid grid-cols-2 gap-3">
                {predefinedTopics.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => handleTopicSelect(topic)}
                    className={`border-2 rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                      selectedTopic === topic
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 'difficulty' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              STEP 2 Pick a challenge level:
            </h2>
            <div className="space-y-4 mb-6">
              {difficultyOptions.map((option) => (
                <button
                  key={option.level}
                  onClick={() => setSelectedDifficulty(option.level)}
                  className={`w-full border-2 rounded-lg p-4 text-left transition-all ${
                    selectedDifficulty === option.level
                      ? `${option.borderColor} bg-purple-50`
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{option.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-semibold ${option.color}`}>{option.title}</h3>
                        {selectedDifficulty === option.level && (
                          <span className="text-green-500 text-xs font-semibold">Selected</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{option.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">
                Friendly quiz with instant feedback
              </h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Bite-sized explanations for every answer.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Tone automatically matches the learner profile.</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className={`w-full py-4 rounded-lg font-semibold transition-colors ${
            canGenerate
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Generate Quiz
        </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

