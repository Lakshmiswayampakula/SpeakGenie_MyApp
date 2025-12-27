import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import type { DifficultyLevel } from '../types'
import { addXP } from '../utils/xpSystem'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

// Generate quiz questions based on topic and difficulty
function generateQuestions(topic: string, difficulty: DifficultyLevel): Question[] {
  const baseQuestions: Record<DifficultyLevel, Question[]> = {
    easy: [
      {
        id: 1,
        question: `What is the main topic of "${topic}"?`,
        options: [
          `Learning about ${topic}`,
          `Understanding ${topic} basics`,
          `Exploring ${topic}`,
          `All about ${topic}`,
        ],
        correctAnswer: 3,
        explanation: `This quiz focuses on teaching you all about ${topic} in a simple and easy way.`,
      },
      {
        id: 2,
        question: `Which word best describes ${topic}?`,
        options: ['Interesting', 'Fun', 'Educational', 'All of the above'],
        correctAnswer: 3,
        explanation: `${topic} can be described as interesting, fun, and educational all at once!`,
      },
      {
        id: 3,
        question: `Why is ${topic} important to learn?`,
        options: [
          'It helps us understand the world',
          'It is useful in daily life',
          'It makes us smarter',
          'All of the above',
        ],
        correctAnswer: 3,
        explanation: `Learning about ${topic} is important for many reasons - it helps us understand the world, is useful in daily life, and expands our knowledge.`,
      },
      {
        id: 4,
        question: `What can you do with knowledge about ${topic}?`,
        options: [
          'Share it with friends',
          'Use it in conversations',
          'Apply it in real life',
          'All of the above',
        ],
        correctAnswer: 3,
        explanation: `Knowledge about ${topic} can be shared with friends, used in conversations, and applied in real-life situations.`,
      },
    ],
    medium: [
      {
        id: 1,
        question: `What are the key aspects of ${topic}?`,
        options: [
          'Basic concepts and examples',
          'Detailed understanding and applications',
          'Simple facts only',
          'Just the main idea',
        ],
        correctAnswer: 1,
        explanation: `Understanding ${topic} involves learning detailed concepts and how they apply in everyday situations.`,
      },
      {
        id: 2,
        question: `How does ${topic} relate to everyday life?`,
        options: [
          'It has no connection',
          'It is only theoretical',
          'It appears in many situations',
          'It is rarely relevant',
        ],
        correctAnswer: 2,
        explanation: `${topic} appears in many everyday situations and understanding it helps us navigate daily life better.`,
      },
      {
        id: 3,
        question: `What makes ${topic} interesting to study?`,
        options: [
          'Its complexity',
          'Its practical applications',
          'Its variety of examples',
          'All of the above',
        ],
        correctAnswer: 3,
        explanation: `${topic} is interesting because of its complexity, practical applications, and the variety of examples we can explore.`,
      },
      {
        id: 4,
        question: `Which approach works best for learning ${topic}?`,
        options: [
          'Memorizing facts',
          'Understanding concepts and practicing',
          'Reading once',
          'Avoiding examples',
        ],
        correctAnswer: 1,
        explanation: `The best way to learn ${topic} is by understanding the concepts deeply and practicing with examples.`,
      },
    ],
    hard: [
      {
        id: 1,
        question: `What are the deeper implications of understanding ${topic}?`,
        options: [
          'Surface-level knowledge only',
          'Critical thinking and analysis',
          'Basic memorization',
          'Simple recognition',
        ],
        correctAnswer: 1,
        explanation: `Truly understanding ${topic} requires critical thinking and the ability to analyze complex situations.`,
      },
      {
        id: 2,
        question: `How can you apply advanced knowledge of ${topic}?`,
        options: [
          'In simple situations only',
          'In complex problem-solving scenarios',
          'Only in tests',
          'Never in real life',
        ],
        correctAnswer: 1,
        explanation: `Advanced knowledge of ${topic} is most valuable when applied to complex problem-solving scenarios.`,
      },
      {
        id: 3,
        question: `What challenges might you face when learning ${topic}?`,
        options: [
          'No challenges',
          'Understanding abstract concepts',
          'Connecting different ideas',
          'Both B and C',
        ],
        correctAnswer: 3,
        explanation: `Learning ${topic} can be challenging when dealing with abstract concepts and connecting different ideas together.`,
      },
      {
        id: 4,
        question: `What is the most effective way to master ${topic}?`,
        options: [
          'Quick reading',
          'Deep analysis, practice, and reflection',
          'Avoiding difficult parts',
          'Focusing only on easy aspects',
        ],
        correctAnswer: 1,
        explanation: `Mastering ${topic} requires deep analysis, consistent practice, and thoughtful reflection on what you've learned.`,
      },
    ],
  }

  return baseQuestions[difficulty] || baseQuestions.easy
}

export default function QuizQuestionsScreen() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const topic = searchParams.get('topic') || 'General Knowledge'
  const difficulty = (searchParams.get('difficulty') || 'easy') as DifficultyLevel

  const [questions] = useState<Question[]>(() => generateQuestions(topic, difficulty))
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex)
  }

  const handleNext = () => {
    if (selectedAnswer === null) return

    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswer
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setShowResults(true)
    }
  }

  // Calculate progress based on answered questions
  const answeredCount = answers.filter(answer => answer !== undefined).length
  const progress = (answeredCount / questions.length) * 100

  const calculateScore = () => {
    let correct = 0
    questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        correct++
      }
    })
    return { correct, total: questions.length }
  }

  // Award XP when results are shown
  useEffect(() => {
    if (showResults) {
      const score = calculateScore()
      const percentage = (score.correct / score.total) * 100
      
      // Award XP based on performance and difficulty
      // Easy: base XP, Medium: 1.5x, Hard: 2x
      const difficultyMultiplier = difficulty === 'easy' ? 1 : difficulty === 'medium' ? 1.5 : 2
      let baseXP = 10
      
      if (percentage === 100) {
        baseXP = 50
      } else if (percentage >= 70) {
        baseXP = 30
      } else if (percentage >= 50) {
        baseXP = 20
      }
      
      const xpReward = Math.round(baseXP * difficultyMultiplier)
      addXP(xpReward)
      
      // Trigger a custom event to update HomeScreen XP
      window.dispatchEvent(new CustomEvent('xpUpdated'))
    }
  }, [showResults, difficulty])

  if (showResults) {
    const score = calculateScore()
    const percentage = Math.round((score.correct / score.total) * 100)
    
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
          <div className="mb-6">
            <button
              onClick={() => navigate('/learn')}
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
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Quiz Results
            </h1>
            <p className="text-gray-600 mb-4">Topic: {topic}</p>
          </div>

          <div className="text-center mb-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 border-2 border-green-200">
            <div className="text-6xl mb-4">
              {score.correct === score.total
                ? '🎉'
                : percentage >= 70
                  ? '👍'
                  : percentage >= 50
                    ? '📚'
                    : '💪'}
            </div>
            <div className="text-5xl font-bold text-green-500 mb-2">
              {score.correct} / {score.total}
            </div>
            <div className="text-2xl font-semibold text-gray-700 mb-2">
              {percentage}% Correct
            </div>
            <p className="text-gray-600 text-lg">
              {score.correct === score.total
                ? 'Perfect score! Excellent work! 🌟'
                : percentage >= 70
                  ? 'Great job! You did really well!'
                  : percentage >= 50
                    ? 'Good effort! Keep learning!'
                    : 'Keep practicing! You can do better next time!'}
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Question Review</h2>
            {questions.map((question, index) => {
              const userAnswer = answers[index]
              const isCorrect = userAnswer === question.correctAnswer
              const hasAnswer = userAnswer !== undefined

              return (
                <div
                  key={question.id}
                  className={`border-2 rounded-lg p-4 ${
                    isCorrect
                      ? 'border-green-500 bg-green-50'
                      : hasAnswer
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-300 bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span
                      className={`text-2xl ${
                        isCorrect ? 'text-green-500' : hasAnswer ? 'text-red-500' : 'text-gray-400'
                      }`}
                    >
                      {isCorrect ? '✓' : hasAnswer ? '✗' : '○'}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Question {index + 1}: {question.question}
                      </h3>
                      <div className="space-y-2">
                        {question.options.map((option, optIndex) => {
                          const isUserAnswer = userAnswer === optIndex
                          const isCorrectAnswer = question.correctAnswer === optIndex

                          return (
                            <div
                              key={optIndex}
                              className={`p-3 rounded ${
                                isCorrectAnswer
                                  ? 'bg-green-200 border-2 border-green-500'
                                  : isUserAnswer && !isCorrectAnswer
                                    ? 'bg-red-200 border-2 border-red-500'
                                    : 'bg-gray-100 border border-gray-300'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                {isCorrectAnswer && (
                                  <span className="text-green-600 font-bold">✓ Correct</span>
                                )}
                                {isUserAnswer && !isCorrectAnswer && (
                                  <span className="text-red-600 font-bold">✗ Your Answer</span>
                                )}
                                {!isUserAnswer && !isCorrectAnswer && (
                                  <span className="text-gray-400 text-sm">Not selected</span>
                                )}
                                <span
                                  className={isCorrectAnswer ? 'font-semibold text-gray-800' : 'text-gray-700'}
                                >
                                  {option}
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                        <p className="text-sm text-gray-700">
                          <span className="font-semibold">Explanation:</span> {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/learn')}
              className="flex-1 bg-gray-500 text-white font-semibold py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Create New Quiz
            </button>
            <button
              onClick={() => {
                setShowResults(false)
                setCurrentQuestion(0)
                setAnswers([])
              }}
              className="flex-1 bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              Retake Quiz
            </button>
          </div>
        </div>
        <BottomNav />
      </div>
    )
  }

  const question = questions[currentQuestion]
  const currentAnswer = answers[currentQuestion]
  const isLastQuestion = currentQuestion === questions.length - 1

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
        <div className="mb-6">
          <button
            onClick={() => navigate('/learn')}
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
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {topic}
          </h1>
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <div className="flex items-center gap-3">
              <p className="text-sm text-gray-500">
                {Math.round(progress)}% Complete
              </p>
              <p className="text-sm text-gray-500 capitalize">
                {difficulty} Level
              </p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-lg p-6 md:p-8 mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
            {question.question}
          </h2>
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index || currentAnswer === index
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full text-left p-4 border-2 rounded-lg transition-all font-medium ${
                    isSelected
                      ? 'border-green-500 bg-green-50 text-gray-800'
                      : 'border-gray-300 text-gray-700 hover:border-green-500 hover:bg-green-50'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>

        {selectedAnswer !== null && (
          <div className="mb-6">
            <button
              onClick={handleNext}
              className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-colors shadow-lg"
            >
              {isLastQuestion ? 'Submit' : 'Next Question'}
            </button>
          </div>
        )}

        {selectedAnswer === null && (
          <div className="text-center text-sm text-gray-500">
            Select your answer to continue
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  )
}

