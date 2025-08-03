import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Smile, 
  Heart, 
  Meh, 
  Frown, 
  TrendingUp,
  Calendar,
  Plus,
  BarChart3,
  Target,
  Zap
} from 'lucide-react'
import { format, subDays, startOfWeek, endOfWeek } from 'date-fns'

interface MoodEntry {
  id: string
  date: string
  mood: 'excellent' | 'good' | 'neutral' | 'bad' | 'terrible'
  note: string
  timestamp: number
}

const MoodTracker = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([])
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null)
  const [note, setNote] = useState('')
  const [showEntryForm, setShowEntryForm] = useState(false)

  const moods = [
    { value: 'excellent', icon: Heart, label: 'Excellent', color: 'text-green-500', bgColor: 'bg-green-100' },
    { value: 'good', icon: Smile, label: 'Good', color: 'text-blue-500', bgColor: 'bg-blue-100' },
    { value: 'neutral', icon: Meh, label: 'Neutral', color: 'text-yellow-500', bgColor: 'bg-yellow-100' },
    { value: 'bad', icon: Frown, label: 'Bad', color: 'text-orange-500', bgColor: 'bg-orange-100' },
    { value: 'terrible', icon: Frown, label: 'Terrible', color: 'text-red-500', bgColor: 'bg-red-100' }
  ]

  useEffect(() => {
    const savedEntries = localStorage.getItem('moodEntries')
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('moodEntries', JSON.stringify(entries))
  }, [entries])

  const addMoodEntry = () => {
    if (!selectedMood) return

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: format(new Date(), 'yyyy-MM-dd'),
      mood: selectedMood,
      note,
      timestamp: Date.now()
    }

    setEntries(prev => [newEntry, ...prev])
    setSelectedMood(null)
    setNote('')
    setShowEntryForm(false)
  }

  const getMoodIcon = (mood: string) => {
    const moodData = moods.find(m => m.value === mood)
    if (moodData) {
      const Icon = moodData.icon
      return <Icon className={`w-5 h-5 ${moodData.color}`} />
    }
    return null
  }

  const getMoodScore = (mood: string) => {
    const scores = { excellent: 5, good: 4, neutral: 3, bad: 2, terrible: 1 }
    return scores[mood as keyof typeof scores] || 0
  }

  const getAverageMood = () => {
    if (entries.length === 0) return 0
    const total = entries.reduce((sum, entry) => sum + getMoodScore(entry.mood), 0)
    return total / entries.length
  }

  const getWeeklyMood = () => {
    const weekStart = startOfWeek(new Date())
    const weekEnd = endOfWeek(new Date())
    const weekEntries = entries.filter(entry => {
      const entryDate = new Date(entry.date)
      return entryDate >= weekStart && entryDate <= weekEnd
    })
    
    if (weekEntries.length === 0) return 0
    const total = weekEntries.reduce((sum, entry) => sum + getMoodScore(entry.mood), 0)
    return total / weekEntries.length
  }

  const getMoodTrend = () => {
    if (entries.length < 2) return 'stable'
    const recent = entries.slice(0, 7)
    const older = entries.slice(7, 14)
    
    if (recent.length === 0 || older.length === 0) return 'stable'
    
    const recentAvg = recent.reduce((sum, entry) => sum + getMoodScore(entry.mood), 0) / recent.length
    const olderAvg = older.reduce((sum, entry) => sum + getMoodScore(entry.mood), 0) / older.length
    
    if (recentAvg > olderAvg) return 'improving'
    if (recentAvg < olderAvg) return 'declining'
    return 'stable'
  }

  const getMoodColor = (score: number) => {
    if (score >= 4.5) return 'text-green-500'
    if (score >= 3.5) return 'text-blue-500'
    if (score >= 2.5) return 'text-yellow-500'
    if (score >= 1.5) return 'text-orange-500'
    return 'text-red-500'
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-calm-800 mb-4">Mood Tracker</h1>
        <p className="text-xl text-calm-600">Track your emotional well-being and patterns</p>
      </motion.div>

      {/* Quick Add Mood */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="meditation-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-calm-800">How are you feeling today?</h2>
          {!showEntryForm && (
            <button
              onClick={() => setShowEntryForm(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>Add Entry</span>
            </button>
          )}
        </div>

        {showEntryForm ? (
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-4">
              {moods.map((mood) => {
                const Icon = mood.icon
                return (
                  <button
                    key={mood.value}
                    onClick={() => setSelectedMood(mood.value as any)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedMood === mood.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-calm-200 hover:border-calm-300'
                    }`}
                  >
                    <Icon className={`w-8 h-8 ${mood.color} mx-auto mb-2`} />
                    <div className="text-sm font-medium text-calm-800">{mood.label}</div>
                  </button>
                )
              })}
            </div>

            {selectedMood && (
              <div className="space-y-4">
                <textarea
                  placeholder="Add a note about your mood (optional)..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-3 border border-calm-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  rows={3}
                />
                
                <div className="flex space-x-3">
                  <button
                    onClick={addMoodEntry}
                    className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Save Entry</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowEntryForm(false)
                      setSelectedMood(null)
                      setNote('')
                    }}
                    className="flex items-center space-x-2 bg-calm-200 text-calm-700 px-6 py-3 rounded-xl font-semibold hover:bg-calm-300 transition-all duration-200"
                  >
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <Smile className="w-16 h-16 text-calm-300 mx-auto mb-4" />
            <p className="text-calm-600 mb-4">Track your daily mood to understand your emotional patterns</p>
            <button
              onClick={() => setShowEntryForm(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 mx-auto"
            >
              <Plus className="w-5 h-5" />
              <span>Add Today's Mood</span>
            </button>
          </div>
        )}
      </motion.div>

      {/* Mood Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="meditation-card text-center">
          <BarChart3 className="w-8 h-8 text-primary-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-calm-800">{getAverageMood().toFixed(1)}</div>
          <div className="text-sm text-calm-600">Average Mood</div>
        </div>
        
        <div className="meditation-card text-center">
          <Calendar className="w-8 h-8 text-primary-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-calm-800">{getWeeklyMood().toFixed(1)}</div>
          <div className="text-sm text-calm-600">This Week</div>
        </div>
        
        <div className="meditation-card text-center">
          <TrendingUp className="w-8 h-8 text-primary-500 mx-auto mb-2" />
          <div className={`text-2xl font-bold ${getMoodColor(getAverageMood())}`}>
            {getMoodTrend() === 'improving' ? '↗' : getMoodTrend() === 'declining' ? '↘' : '→'}
          </div>
          <div className="text-sm text-calm-600">Trend</div>
        </div>
      </motion.div>

      {/* Recent Entries */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-2xl font-semibold text-calm-800 mb-6">Recent Entries</h2>
        
        {entries.length === 0 ? (
          <div className="meditation-card text-center py-12">
            <Smile className="w-12 h-12 text-calm-300 mx-auto mb-4" />
            <p className="text-calm-600">No mood entries yet. Start tracking your emotions!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.slice(0, 10).map((entry) => (
              <motion.div
                key={entry.id}
                whileHover={{ scale: 1.02 }}
                className="meditation-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getMoodIcon(entry.mood)}
                    <div>
                      <div className="font-semibold text-calm-800">
                        {moods.find(m => m.value === entry.mood)?.label}
                      </div>
                      <div className="text-sm text-calm-600">
                        {format(new Date(entry.date), 'EEEE, MMMM do')}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-calm-500">
                      {format(new Date(entry.timestamp), 'h:mm a')}
                    </div>
                    {entry.note && (
                      <div className="text-xs text-calm-400 mt-1 max-w-xs truncate">
                        "{entry.note}"
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Mood Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="meditation-card"
      >
        <h2 className="text-2xl font-semibold text-calm-800 mb-4">Mood Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
            <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <h3 className="font-semibold text-calm-800 mb-2">Track Patterns</h3>
            <p className="text-sm text-calm-600">Identify what affects your mood and build better habits.</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
            <Zap className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-semibold text-calm-800 mb-2">Early Warning</h3>
            <p className="text-sm text-calm-600">Notice mood changes early and take proactive steps.</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl">
            <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <h3 className="font-semibold text-calm-800 mb-2">Progress Tracking</h3>
            <p className="text-sm text-calm-600">See your emotional well-being improve over time.</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default MoodTracker 