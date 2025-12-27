import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen'
import NowPlayingScreen from './screens/NowPlayingScreen'
import QuizScreen from './screens/QuizScreen'
import QuizQuestionsScreen from './screens/QuizQuestionsScreen'
import CallScreen from './screens/CallScreen'
import LivePracticeScreen from './screens/LivePracticeScreen'
import FindingPartnerScreen from './screens/FindingPartnerScreen'
import AICallScreen from './screens/AICallScreen'
import ProfileScreen from './screens/ProfileScreen'
import StoriesListScreen from './screens/StoriesListScreen'
import StoryQuizScreen from './screens/StoryQuizScreen'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/learn" element={<QuizScreen />} />
          <Route path="/quiz-questions" element={<QuizQuestionsScreen />} />
          <Route path="/call" element={<CallScreen />} />
          <Route path="/live-practice" element={<LivePracticeScreen />} />
          <Route path="/finding-partner" element={<FindingPartnerScreen />} />
          <Route path="/ai-call" element={<AICallScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/now-playing" element={<NowPlayingScreen />} />
          <Route path="/stories" element={<StoriesListScreen />} />
          <Route path="/story-quiz" element={<StoryQuizScreen />} />
          <Route path="/quiz" element={<QuizScreen />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

