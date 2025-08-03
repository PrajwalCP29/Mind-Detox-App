import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Meditation from './pages/Meditation'
import Breathing from './pages/Breathing'
import Journal from './pages/Journal'
import MoodTracker from './pages/MoodTracker'
import Sounds from './pages/Sounds'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-calm-50 via-lavender-50 to-primary-50">
        <Navbar />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 py-8"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/meditation" element={<Meditation />} />
            <Route path="/breathing" element={<Breathing />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/mood" element={<MoodTracker />} />
            <Route path="/sounds" element={<Sounds />} />
          </Routes>
        </motion.div>
      </div>
    </Router>
  )
}

export default App 