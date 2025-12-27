import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { addXP } from '../utils/xpSystem'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

// Story-specific quiz questions based on actual audio content
const storyQuizzes: Record<string, Question[]> = {
  '1': [
    {
      id: 1,
      question: 'Why was Jason worried about spending Christmas in Iceland?',
      options: ['He didn\'t like cold weather', 'He heard that Santa doesn\'t visit Iceland', 'He didn\'t like volcanoes', 'He missed his friends'],
      correctAnswer: 1,
      explanation: 'Jason was worried because he heard that Santa doesn\'t visit Iceland, and he thought Christmas wouldn\'t be special without Santa.',
    },
    {
      id: 2,
      question: 'How many Christmas Imps visit Iceland according to the story?',
      options: ['7', '10', '13', '15'],
      correctAnswer: 2,
      explanation: 'According to Icelandic tradition, 13 Christmas Imps (Yule Lads) visit homes in December, one each night leading up to Christmas.',
    },
    {
      id: 3,
      question: 'What was the first present Jason received from the Imps?',
      options: ['A toy car', 'A bar of chocolate', 'A potato', 'A book'],
      correctAnswer: 2,
      explanation: 'The first Imp, Gully, left Jason a potato in his shoe, which meant Jason had been naughty according to the Imps\' tradition.',
    },
    {
      id: 4,
      question: 'What did the last Imp, Candle Snatcher, like to steal?',
      options: ['Candles and light bulbs', 'Food', 'Toys', 'Money'],
      correctAnswer: 0,
      explanation: 'Candle Snatcher (Kertasníkir) was the last Yule Lad to arrive and he loved candles and light bulbs, which he would steal to light his way through dark winter nights.',
    },
    {
      id: 5,
      question: 'What did Jason see when he finally caught one of the Imps?',
      options: ['His dad playing a trick', 'A small figure with a yellow face and pointy ears', 'A regular person', 'Nothing at all'],
      correctAnswer: 1,
      explanation: 'When Jason caught Candle Snatcher, he saw a little figure with a strange yellow face, bright cat-like eyes, and pointy ears that floated through the window.',
    },
    {
      id: 6,
      question: 'What was the name of the giant black cat that Jason saw?',
      options: ['The Yule Cat', 'Gryla\'s Cat', 'The Christmas Cat', 'All of the above'],
      correctAnswer: 3,
      explanation: 'The giant black cat is called the Yule Cat (Jólakötturinn), and it belongs to Gryla, the troll mother. It\'s said to prowl on Christmas Eve.',
    },
    {
      id: 7,
      question: 'What finally made Jason believe in the 13 Christmas Imps?',
      options: ['His parents told him', 'He saw one with his own eyes', 'He read about them', 'Magnus convinced him'],
      correctAnswer: 1,
      explanation: 'Jason finally believed in the 13 Christmas Imps when he saw Candle Snatcher with his own eyes - a little figure with a yellow face and pointy ears that floated through the window.',
    },
  ],
  '2': [
    {
      id: 1,
      question: 'Where did Jake and his family go for their holiday?',
      options: ['Scotland', 'Wales', 'Ireland', 'England'],
      correctAnswer: 1,
      explanation: 'Jake and his family visited a scenic part of Britain called Wales, where there are castles, rolling hills, and long sandy beaches.',
    },
    {
      id: 2,
      question: 'What was the name of the prize pig that helped find the treasure?',
      options: ['The King', 'The Emperor', 'The Prince', 'The Duke'],
      correctAnswer: 1,
      explanation: 'The farmer called the magnificent pig "The Emperor" because he was in charge of all the other pigs and had won first prize as the finest pig in all of Wales.',
    },
    {
      id: 3,
      question: 'What was Birdy\'s connection to the buried treasure?',
      options: ['He found it by accident', 'He was friends with a Welsh druid who buried it 2000 years ago', 'He read about it in a book', 'He saw it in a dream'],
      correctAnswer: 1,
      explanation: 'Birdy explained that about 2000 years ago, he visited his friend Themgodden, a Welsh druid, who buried his gold to hide it from the Romans.',
    },
    {
      id: 4,
      question: 'Where did Birdy say the treasure was buried?',
      options: ['In a cave', 'On top of a pointy hill', 'Under the farmhouse', 'By the beach'],
      correctAnswer: 1,
      explanation: 'Birdy remembered that the druid used to perform ceremonies on top of a pointy hill, and that\'s where he buried his treasure - which was where the pigs lived.',
    },
    {
      id: 5,
      question: 'What was the first treasure item that the Emperor pig dug up?',
      options: ['A sword', 'A goblet', 'A crown', 'A coin'],
      correctAnswer: 1,
      explanation: 'The Emperor pig dug up a goblet that glowed red in the sinking sunlight. It was silver and very old, with an emblem of a crow engraved on it.',
    },
    {
      id: 6,
      question: 'What deal did the farmer make with the treasure hunter?',
      options: ['30-70 split', '50-50 split', '60-40 split', 'All to the farmer'],
      correctAnswer: 1,
      explanation: 'The farmer had a deal with the metal detector man: if he found any treasure on the farm, they would split it 50-50 - half his, half mine.',
    },
    {
      id: 7,
      question: 'What did Jake receive as a souvenir from the treasure hunt?',
      options: ['A silver sword', 'A golden coin', 'A silver goblet with a crow emblem', 'A bronze tray'],
      correctAnswer: 2,
      explanation: 'Jake received the silver goblet with the crow emblem. The museum bought all the treasure with the wild boar sign, but gave back the bird goblet because it didn\'t fit the collection.',
    },
  ],
  '3': [
    {
      id: 1,
      question: 'What was the name of the poor woodcutter in the first Chinese tale?',
      options: ['Jin', 'Wei', 'Mei', 'Lan'],
      correctAnswer: 1,
      explanation: 'The poor woodcutter was called Wei, who was not very good at cutting wood and often got scolded by his wife Mei.',
    },
    {
      id: 2,
      question: 'Why did the apes think Wei was their ancestor?',
      options: ['He looked like them', 'He had no tail, which they thought was wise', 'He could climb trees', 'He spoke their language'],
      correctAnswer: 1,
      explanation: 'The eldest ape said Wei had no tail, which was very wise, and they thought he was their great forefather, so they made him their king.',
    },
    {
      id: 3,
      question: 'What did Wei do when he became King of the Apes?',
      options: ['He ran away immediately', 'He learned their language and settled disputes', 'He fought with them', 'He tried to eat them'],
      correctAnswer: 1,
      explanation: 'Wei learned the language of the apes (mostly hoots, claps, and wiggly eyebrow signals) and spent his days settling important disputes like "Who took the last banana?"',
    },
    {
      id: 4,
      question: 'Why did Wei eventually leave the apes?',
      options: ['They tried to hurt him', 'They started asking tricky questions about why he was different', 'He got bored', 'His wife called him'],
      correctAnswer: 1,
      explanation: 'The apes started asking tricky questions like "Why does the Great Forefather need to sleep in a bed and not in a tree?" and "Why does he refuse to eat ants and termites?" So Wei decided to leave before more questions came.',
    },
    {
      id: 5,
      question: 'What happened when Jin tried to become King of the Apes?',
      options: ['He succeeded', 'The apes recognized him as another ancestor', 'The apes pelted him with nuts, twigs, and rotten fruit', 'They made him king too'],
      correctAnswer: 2,
      explanation: 'The elder ape recognized Jin as a cheeky impostor who came to trick them out of their gold, so the apes pelted him with nuts, twigs, rotten fruit, and a very large coconut.',
    },
    {
      id: 6,
      question: 'In the second tale, what did the fairy serpent demand from the merchant?',
      options: ['Gold and silks', 'One of his daughters as a bride', 'All his money', 'His business'],
      correctAnswer: 1,
      explanation: 'The fairy serpent demanded one of the merchant\'s daughters as his bride in exchange for letting the merchant go after he picked flowers from the serpent\'s garden.',
    },
    {
      id: 7,
      question: 'How did Lan break the spell on the fairy serpent?',
      options: ['She ran away', 'She poured water over him with tears of care', 'She found a magic potion', 'She said a magic word'],
      correctAnswer: 1,
      explanation: 'When Lan found the serpent dying, she ran to get water from a moonlit stream and poured it over him with her tears. Her duty, care, and gentle heart broke the spell, transforming him into a prince.',
    },
  ],
  '4': [
    {
      id: 1,
      question: 'What was the name of the Tsar who owned the garden with golden apples?',
      options: ['Tsar Ivan', 'Tsar Vyslav Andronovich', 'Tsar Dolmat', 'Tsar Afron'],
      correctAnswer: 1,
      explanation: 'The story begins with Tsar Vyslav Andronovich, who had three sons: Dmitry, Vasily, and the youngest, Ivan.',
    },
    {
      id: 2,
      question: 'What was special about the Firebird?',
      options: ['It could talk', 'It had golden feathers and eyes like oriental crystals', 'It was very large', 'It could grant wishes'],
      correctAnswer: 1,
      explanation: 'The Firebird had golden feathers, and its eyes were like oriental crystals. It would light up the garden with a golden glow when it visited.',
    },
    {
      id: 3,
      question: 'What did the sign say would happen if Ivan chose the right path?',
      options: ['He would find the Firebird', 'He would lose his horse but spare his life', 'He would lose his life', 'He would find treasure'],
      correctAnswer: 1,
      explanation: 'The sign said the right path would cost him his horse but spare his life. Ivan chose this path, and indeed, the grey wolf ate his horse.',
    },
    {
      id: 4,
      question: 'What mistake did Ivan make when taking the Firebird?',
      options: ['He didn\'t take it', 'He took the golden cage even though the wolf warned him not to', 'He dropped it', 'He took the wrong bird'],
      correctAnswer: 1,
      explanation: 'The grey wolf warned Ivan not to touch the golden cage, but Ivan went back and took it anyway, which caused alarms and got him caught.',
    },
    {
      id: 5,
      question: 'What did King Dolmat demand in exchange for the Firebird?',
      options: ['Gold', 'A golden-maned horse from Tsar Afron', 'A princess', 'Ivan\'s sword'],
      correctAnswer: 1,
      explanation: 'King Dolmat demanded that Ivan fetch him a golden-maned horse from Tsar Afron in exchange for the Firebird and forgiveness.',
    },
    {
      id: 6,
      question: 'How did the grey wolf help Ivan get Princess Elena?',
      options: ['He gave Ivan a map', 'He transformed himself into Princess Elena to trick Tsar Afron', 'He fought the guards', 'He gave Ivan advice'],
      correctAnswer: 1,
      explanation: 'The grey wolf transformed himself into the likeness of Princess Elena. Ivan took the wolf (disguised as Elena) to Tsar Afron, who exchanged the golden-maned horse for what he thought was the princess.',
    },
    {
      id: 7,
      question: 'What happened to Ivan\'s brothers Dmitry and Vasily?',
      options: ['They helped Ivan', 'They were killed', 'The grey wolf jumped out and scared them away', 'They became friends with Ivan'],
      correctAnswer: 2,
      explanation: 'When Ivan\'s brothers tried to attack him out of jealousy, the grey wolf jumped out of the bushes and filled them with terror, causing them to gallop away and not return for a very long time.',
    },
  ],
  '5': [
    {
      id: 1,
      question: 'What did the mice overhear about Halloween at the café?',
      options: ['There would be a party', 'Ghost pirates were coming to the café', 'The café would close', 'There would be free food'],
      correctAnswer: 1,
      explanation: 'Judith Mouse overheard the café owner saying that ghost pirates were coming to the café on Halloween night, along with ghosts, witches, and decorations.',
    },
    {
      id: 2,
      question: 'Who was chosen to investigate the ghost pirates?',
      options: ['Grandpa Mouse', 'Judith Mouse', 'Jimmy Mouse', 'Rodina Mouse'],
      correctAnswer: 2,
      explanation: 'Jimmy Mouse was chosen as the brave mouse to investigate whether the ghost pirates were real and if they were friendly or dangerous to mice.',
    },
    {
      id: 3,
      question: 'What did Jimmy see at the town square that scared him?',
      options: ['Real ghosts', 'A colossal ghost pirate with a mechanical arm', 'A giant spider', 'Real pirates'],
      correctAnswer: 1,
      explanation: 'Jimmy saw a colossal ghost pirate with a tattered coat, glowing eyepatch, and a mechanical arm that swung a massive cutlass, which was actually a decoration.',
    },
    {
      id: 4,
      question: 'What did Jimmy realize the "ghost pirates" actually were?',
      options: ['Real ghosts', 'Robots', 'Human kids in costumes', 'Animals'],
      correctAnswer: 2,
      explanation: 'Jimmy realized that the ghost pirates, witches, and goblins were actually human children dressed in Halloween costumes, not real ghosts or pirates.',
    },
    {
      id: 5,
      question: 'What game were the children playing at the café?',
      options: ['Hide and seek', 'Bob the apple', 'Tag', 'Musical chairs'],
      correctAnswer: 1,
      explanation: 'The children were playing "bob the apple" at the café, which involved trying to bite apples floating in water, and the café floor was getting increasingly soaked.',
    },
    {
      id: 6,
      question: 'What did Jimmy report back to the other mice?',
      options: ['The ghosts were real and dangerous', 'It was a mess with crumbs everywhere', 'The café was destroyed', 'Everyone should run away'],
      correctAnswer: 1,
      explanation: 'Jimmy reported that it was "a mess, the most frightful mess, crumbs everywhere!" which was wonderful news for the mice who could eat all the delicious crumbs.',
    },
    {
      id: 7,
      question: 'What was the mice\'s final conclusion about the Halloween event?',
      options: ['It was terrifying', 'Human kids are far messier than real ghosts', 'They should leave the café', 'Ghosts are real'],
      correctAnswer: 1,
      explanation: 'The mice concluded that human kids are far messier than real ghosts, and they had the best Halloween ever cleaning up all the delicious crumbs left behind.',
    },
  ],
  '6': [
    {
      id: 1,
      question: 'In the first fable, what animal was hiding in the cave waiting for the jackal?',
      options: ['A tiger', 'A bear', 'A lion', 'A wolf'],
      correctAnswer: 2,
      explanation: 'A mighty lion, who had grown slow and weary with age, was hiding in the cave waiting for the jackal to return so he could have an easy meal.',
    },
    {
      id: 2,
      question: 'How did the jackal know something was wrong with the cave?',
      options: ['He heard noises', 'He saw large paw prints that went into the cave but didn\'t come out', 'He smelled the lion', 'The cave looked different'],
      correctAnswer: 1,
      explanation: 'The jackal noticed large paw prints in the dirt that led into the cave but didn\'t come out, which made him suspicious that an enemy was hiding inside.',
    },
    {
      id: 3,
      question: 'What trick did the jackal use to expose the lion?',
      options: ['He threw rocks', 'He called out to the cave as if it could talk', 'He set a trap', 'He ran away'],
      correctAnswer: 1,
      explanation: 'The clever jackal stood at the mouth of the cave and called out "Hello, cave! How are you this evening?" pretending the cave could talk, which tricked the lion into answering.',
    },
    {
      id: 4,
      question: 'What lesson did the lion learn from the jackal?',
      options: ['Lions are stronger', 'It\'s useless to try and outtrick a master-trickster', 'Caves can talk', 'Jackals are easy prey'],
      correctAnswer: 1,
      explanation: 'The hungry lion learned that it\'s useless to try and outtrick a master-trickster like the clever jackal.',
    },
    {
      id: 5,
      question: 'In the second fable, what was the bedbug\'s careful routine?',
      options: ['He bit immediately', 'He waited until the king was in the deepest part of his sleep', 'He never bit', 'He bit during the day'],
      correctAnswer: 1,
      explanation: 'The bedbug prided himself on waiting until the king was in the deepest part of his sleep before taking a bite, thinking "Why take unnecessary risks? A good life is a quiet life."',
    },
    {
      id: 6,
      question: 'What did the flea do that caused the king to wake up?',
      options: ['He waited patiently', 'He bit the king sharply before the king was fully asleep', 'He made noise', 'He didn\'t do anything'],
      correctAnswer: 1,
      explanation: 'The flea, being impatient, decided he couldn\'t wait for the king to start snoring and bit him sharply on the neck, causing the king to wake up with a roar.',
    },
    {
      id: 7,
      question: 'What happened to the bedbug because of the flea\'s actions?',
      options: ['Nothing', 'He escaped safely', 'The servants found him and killed him with one swift slap', 'He became friends with the flea'],
      correctAnswer: 2,
      explanation: 'When the servants searched for what bit the king, they found the poor bedbug clinging to the mattress and killed him with one swift slap, while the flea escaped unnoticed.',
    },
  ],
}

export default function StoryQuizScreen() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const storyId = searchParams.get('story') || '1'
  const quizQuestions: Question[] = storyQuizzes[storyId] || storyQuizzes['1']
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

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setShowResults(true)
    }
  }

  // Calculate progress based on answered questions
  const answeredCount = answers.filter(answer => answer !== undefined).length
  const progress = (answeredCount / quizQuestions.length) * 100

  const calculateScore = () => {
    let correct = 0
    quizQuestions.forEach((q: Question, index: number) => {
      if (answers[index] === q.correctAnswer) {
        correct++
      }
    })
    return { correct, total: quizQuestions.length }
  }

  // Award XP when results are shown
  useEffect(() => {
    if (showResults) {
      const score = calculateScore()
      const percentage = (score.correct / score.total) * 100
      
      // Award XP based on performance
      // Perfect score: 50 XP, 70%+: 30 XP, 50%+: 20 XP, below 50%: 10 XP
      let xpReward = 10
      if (percentage === 100) {
        xpReward = 50
      } else if (percentage >= 70) {
        xpReward = 30
      } else if (percentage >= 50) {
        xpReward = 20
      }
      
      addXP(xpReward)
      
      // Trigger a custom event to update HomeScreen XP
      window.dispatchEvent(new CustomEvent('xpUpdated'))
    }
  }, [showResults])

  if (showResults) {
    const score = calculateScore()
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Results</h1>
            <div className="text-6xl mb-4">
              {score.correct === score.total ? '🎉' : score.correct >= score.total * 0.7 ? '👍' : '📚'}
            </div>
            <div className="text-4xl font-bold text-green-500 mb-2">
              {score.correct} / {score.total}
            </div>
            <p className="text-gray-600">
              You got {score.correct} out of {score.total} questions correct!
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {quizQuestions.map((question: Question, index: number) => {
              const userAnswer = answers[index]
              const isCorrect = userAnswer === question.correctAnswer
              
              return (
                <div
                  key={question.id}
                  className={`border-2 rounded-lg p-4 ${
                    isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className={`text-2xl ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                      {isCorrect ? '✓' : '✗'}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Question {index + 1}: {question.question}
                      </h3>
                      <div className="space-y-2">
                        {question.options.map((option: string, optIndex: number) => {
                          const isUserAnswer = userAnswer === optIndex
                          const isCorrectAnswer = question.correctAnswer === optIndex
                          
                          return (
                            <div
                              key={optIndex}
                              className={`p-2 rounded ${
                                isCorrectAnswer
                                  ? 'bg-green-200 border-2 border-green-500'
                                  : isUserAnswer && !isCorrectAnswer
                                    ? 'bg-red-200 border-2 border-red-500'
                                    : 'bg-gray-100'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                {isCorrectAnswer && <span className="text-green-600 font-bold">✓ Correct</span>}
                                {isUserAnswer && !isCorrectAnswer && <span className="text-red-600 font-bold">✗ Your Answer</span>}
                                <span className={isCorrectAnswer ? 'font-semibold' : ''}>{option}</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <div className="mt-3 p-2 bg-blue-50 rounded border border-blue-200">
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
              onClick={() => navigate('/home')}
              className="flex-1 bg-gray-500 text-white font-semibold py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Home
            </button>
            <button
              onClick={() => navigate(`/now-playing?story=${storyId}`)}
              className="flex-1 bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              Listen Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  const question = quizQuestions[currentQuestion]
  const currentAnswer = answers[currentQuestion]
  const isLastQuestion = currentQuestion === quizQuestions.length - 1

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
        <div className="mb-6">
          <button
            onClick={() => navigate(`/now-playing?story=${storyId}`)}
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
            Test Your Understanding
          </h1>
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-600">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
            <p className="text-sm text-gray-500">
              {Math.round(progress)}% Complete
            </p>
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
            {question.options.map((option: string, index: number) => {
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
    </div>
  )
}


