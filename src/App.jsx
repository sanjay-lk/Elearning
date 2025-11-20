import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import SubjectPage from './pages/SubjectPage'
import RoadmapPage from './pages/RoadmapPage'
import TopicPage from './pages/TopicPage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="text-2xl font-bold">E-Learning Platform</Link>
              <div className="space-x-4">
                <Link to="/" className="hover:text-blue-200">Home</Link>
                <Link to="/progress" className="hover:text-blue-200">My Progress</Link>
              </div>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subject/:subjectId" element={<SubjectPage />} />
          <Route path="/subject/:subjectId/roadmap" element={<RoadmapPage />} />
          <Route path="/subject/:subjectId/topic/:topicId" element={<TopicPage />} />
          <Route path="/subject/:subjectId/topic/:topicId/quiz" element={<QuizPage />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

